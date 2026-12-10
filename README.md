# Gestão de Frutas

Aplicação web para gerenciamento de frutas, com busca, cadastro, edição e remoção. Desenvolvida com Angular, Angular Material e TypeScript, com dados simulados por um servidor json-server.

Trabalho final da disciplina Programação Visual e Autoria Web (Unidade 3: Projeto Final), Universidade Federal do Rio Grande do Norte, Escola Agrícola de Jundiaí. Professor: Taniro C. Rodrigues.

## Integrantes

- Mateus Gonçalves Teteo
- Everton Tallys

## Tecnologias

- TypeScript
- Angular (standalone components)
- Angular Material
- ReactiveForms
- HttpClient e RxJS
- json-server (versão 0.17.4)
- Git e GitHub

## Funcionalidades

- **Listagem:** tabela com nome, categoria e preço, com paginação e ordenação por coluna.
- **Colunas dinâmicas:** checkboxes acima da tabela mostram ou ocultam as colunas nome, categoria e preço.
- **Busca e filtros:** busca por nome e filtro por categoria, com os filtros refletidos na URL.
- **Cadastro:** formulário com validação de campos obrigatórios e preço mínimo zero, que redireciona para a lista após salvar.
- **Edição:** formulário pré-preenchido com os dados da fruta, salvo com `PUT`.
- **Remoção:** confirmação em diálogo (`MatDialog`) antes de excluir.
- **Feedback:** mensagens de sucesso e erro com `MatSnackBar`, inclusive quando a API está indisponível.
- **Layout responsivo:** barra superior, botão flutuante de cadastro e ajustes para celulares.

## Pré-requisitos

- Node.js (versão LTS)
- npm (instalado junto com o Node.js)
- Angular CLI, instalado globalmente:

  ```bash
  npm install -g @angular/cli
  ```

## Como executar

1. Clone o repositório e entre na pasta do projeto:

   ```bash
   git clone https://github.com/mateusgoncalvesteteo-svg/front_frutas.git
   cd front_frutas
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie a API simulada em um terminal (porta 3000):

   ```bash
   npm run api
   ```

4. Em outro terminal, inicie o frontend (porta 4200):

   ```bash
   ng serve
   ```

5. Abra `http://localhost:4200` no navegador.

Mantenha os dois terminais abertos enquanto estiver usando a aplicação. Se a API não estiver rodando, a lista mostra a mensagem de erro e as ações de cadastro, edição e remoção não funcionam.

## Como usar

- **Buscar:** digite no campo "Buscar por nome" ou "Categoria". A lista atualiza sozinha depois de alguns instantes sem digitar.
- **Mostrar colunas:** marque ou desmarque os checkboxes "Nome", "Categoria" e "Preço" acima da tabela. A coluna de ações fica sempre visível.
- **Cadastrar:** clique no botão `+` no canto inferior direito, preencha nome, descrição, preço e categoria, e clique em "Salvar".
- **Editar:** clique no ícone de lápis na linha da fruta, altere os dados e clique em "Salvar".
- **Excluir:** clique no ícone de lixeira. Na janela de confirmação, escolha "Excluir" para remover ou "Cancelar" para manter a fruta.

## Telas

### Listagem e busca

![Busca por nome e categoria](imagens/busca1.jpeg)

![Colunas dinâmicas na listagem](imagens/filtro.jpeg)

### Cadastro e edição

![Formulário de cadastro](imagens/cadastro.jpeg)

![Formulário de edição](imagens/edicao.jpeg)

### Exclusão e feedback

![Confirmação de exclusão](imagens/excluir.jpeg)

![Mensagem de atualização](imagens/mensagem1.jpeg)

### Responsividade

![Layout em celular](imagens/celular1.jpeg)

## Endpoints da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/frutas` | Lista frutas. Aceita os filtros `name_like` e `category_like`. |
| GET | `/frutas/:id` | Retorna uma fruta. |
| POST | `/frutas` | Cria uma fruta. |
| PUT | `/frutas/:id` | Atualiza uma fruta. |
| DELETE | `/frutas/:id` | Remove uma fruta. |

## Rotas do frontend

| Rota | Tela |
|---|---|
| `/` | Lista de frutas, com busca e filtros |
| `/frutas/nova` | Cadastro de fruta |
| `/frutas/:id/editar` | Edição de fruta |

## Observações

- **Versão do json-server:** a versão está fixada em 0.17.4 no `package.json`. As versões 1.x não aceitam o filtro `name_like`, por isso não atualize o pacote sem testar a busca.
- **Busca sensível a acentos e maiúsculas:** os filtros usam a comparação do json-server, que diferencia maiúsculas, minúsculas e acentos. Por exemplo, "ma" não encontra "Manga", e "i" não encontra "í". Para encontrar, digite exatamente como o nome está salvo.
- **Categoria por trecho:** o campo de categoria usa `category_like`, então "tr" encontra "tropical".
- **Dados de exemplo:** o arquivo `db.json` tem 8 frutas. Cadastros, edições e exclusões feitos durante os testes são gravados nesse arquivo.

## Estrutura do projeto

```
src/app/
├── models/
│   └── fruta.ts                  # interface Fruta
├── services/
│   └── frutas.service.ts         # chamadas HTTP (list, getOne, create, update, delete)
├── frutas/
│   ├── lista-frutas/             # listagem, busca, paginação, colunas e ações
│   ├── formulario-fruta/         # criação e edição
│   └── confirmar-exclusao/       # diálogo de confirmação
├── app.config.ts                 # configuração (router, HttpClient, animações)
├── app.routes.ts                 # rotas da aplicação
└── app.ts                        # componente raiz, com a barra superior
```

## Documentação

A documentação completa do projeto, com requisitos, modelo de dados, endpoints e roteiro de trabalho, está em [docs/documentacao-projeto-frutas.docx](docs/documentacao-projeto-frutas.docx).

## Testes

Os testes foram feitos manualmente, com o navegador aberto e o terminal da API acompanhando as requisições. Cada requisito foi verificado com uma ação na interface e a resposta correspondente no terminal:

| Requisito | Ação testada | Resposta esperada no terminal |
|---|---|---|
| RF01 | Abrir a lista | `GET /frutas 200` |
| RF02 | Paginar e ordenar pelas colunas | Lista reorganizada, sem nova requisição |
| RF03 | Digitar nome e categoria | `GET /frutas?name_like=...&category_like=... 200` |
| RF04 | Cadastrar uma fruta válida | `POST /frutas 201` |
| RF05 | Editar uma fruta e salvar | `PUT /frutas/:id 200` |
| RF06 | Excluir e confirmar | `DELETE /frutas/:id 200` (só após confirmar) |
| RF07 | Salvar, excluir e parar a API | Mensagens de sucesso ou erro na tela |
| Extra | Marcar e desmarcar colunas | Coluna some e volta, sem nova requisição |

[Vídeo de apresentação](https://youtu.be/g64p4Aq7snw)