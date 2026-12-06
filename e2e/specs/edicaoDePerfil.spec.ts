import { testeLogado } from 'e2e/setup/testeLogado';

testeLogado.describe('Pagina de perfil', () => {
  testeLogado('Deve conseguir editar o perfil', async ({ paginaPerfil }) => {
    await paginaPerfil.visitar();
  });
});
