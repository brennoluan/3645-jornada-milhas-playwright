import { gerarPerfil, Perfil } from 'e2e/operacoes/gerarPerfil';
import { test } from 'e2e/setup/fixtures';

test.describe('Pagina de cadastro', () => {
  let novoUsuario: Perfil;

  test.beforeEach(async ({ paginaCadastro }) => {
    await paginaCadastro.visitar();

    novoUsuario = gerarPerfil();
  });

  test('Deve conseguir se cadastrar', async ({ paginaCadastro }) => {
    await paginaCadastro.cadastrarUsuario(novoUsuario);
    await paginaCadastro.cadastroFeitoComSucesso();
  });

  test('nao deve conseguir fazer cadastro com email duplicado', async ({
    paginaCadastro,
  }) => {
    await paginaCadastro.cadastrarUsuario(novoUsuario);
    await paginaCadastro.cadastroFeitoComSucesso();

    await paginaCadastro.visitar();
    await paginaCadastro.cadastrarUsuario(novoUsuario);
    await paginaCadastro.estaMostrandoMensagemDeErro('E-mail já utilizado.');
  });
});
