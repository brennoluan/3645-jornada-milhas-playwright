import { faker } from '@faker-js/faker/locale/pt_BR';

export enum Genero {
  MASCULINO = 'Masculino',
  FEMININO = 'Feminino',
  OUTRO = 'Outro',
}

export type Perfil = {
  nome: string;
  dataNascimento: Date;
  genero: Genero;
  cpf: string;
  telefone: string;
  estado: string;
  cidade: string;
  email: string;
  senha: string;
};

export function gerarPerfil(): Perfil {
  return {
    nome: faker.person.fullName(),
    dataNascimento: faker.date.birthdate(),
    genero: faker.helpers.enumValue(Genero),
    cpf: faker.string.numeric(11),
    telefone: faker.number.binary(),
    estado: faker.location.state(),
    cidade: faker.location.city(),
    email: faker.internet.email(),
    senha: faker.internet.password(),
  };
}
