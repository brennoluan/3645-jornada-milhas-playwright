import { gerarPerfil } from 'e2e/operacoes/gerarPerfil';
import { test } from '../setup/fixtures';

test.describe('Pagina de Login', () => {
  test('Deve conseguir fazer login com email e senha validos', async ({
    paginaLogin,
    paginaCadastro,
  }) => {
    const novoUsuario = gerarPerfil();

    await paginaCadastro.visitar();
    await paginaCadastro.cadastrarUsuario(novoUsuario);
    await paginaCadastro.cadastroFeitoComSucesso();

    await paginaLogin.visitar();
    await paginaLogin.fazerLogin(novoUsuario.email, novoUsuario.senha);
    await paginaLogin.loginFeitoComSucesso();
  });

  test('Nao deve conseguir fazer login com email invalido', async ({
    paginaLogin,
  }) => {
    await paginaLogin.visitar();
    await paginaLogin.fazerLogin('teste@teste123.com', '123456');
    await paginaLogin.estaMostrandoMensagemDeErro(
      'Você não está autorizado a acessar este recurso',
    );
  });
});
