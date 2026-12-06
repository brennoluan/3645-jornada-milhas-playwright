import { testeLogado } from 'e2e/setup/testeLogado';

testeLogado.describe('Pagina de perfil', () => {
  testeLogado('Editar perfil 1', async ({ paginaPrincipal }) => {
    await paginaPrincipal.visitar();
  });

  testeLogado('Editar perfil 2', () => {
    //
  });
});
