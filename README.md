# Mercado online

A pessoa vê os produtos, monta o carrinho e finaliza a compra. A API grava o pedido com a data, o total e os itens, e baixa o estoque. Se algum item não fecha, nada é gravado e nenhum estoque muda.

Stack: Node.js com TypeScript e Express, PostgreSQL com Sequelize, Next.js com React, TypeScript e MUI, Docker e Docker Compose.

- [Como rodar o projeto](#como-rodar-o-projeto)
- [Como rodar os testes](#como-rodar-os-testes)
- [Rotas da API](#rotas-da-api)
- [Decisões](#decisões)
- [O que ficou faltando ou faria com mais tempo](#o-que-ficou-faltando-ou-faria-com-mais-tempo)
- [Uso de IA](#uso-de-ia)

O contrato campo a campo, as mensagens de validação, o modelo do banco e as variáveis de ambiente estão em [backend/README.md](backend/README.md). Versões, scripts e estrutura da tela estão em [frontend/README.md](frontend/README.md).

## Como rodar o projeto

Na raiz do repositório, com o Docker instalado:

```bash
docker compose up --build
```

Esse comando sobe o Postgres, a API e a tela. Na subida, a API cria ou ajusta as tabelas e insere os produtos de exemplo que ainda não existem. São quinze produtos, com estoques diferentes. O Achocolatado 400g começa com estoque zero.

A tela abre em [http://localhost:3000](http://localhost:3000). A API responde em [http://localhost:5150](http://localhost:5150).

`WEB_PORT` muda a porta publicada da tela. `SERVER_PORT` muda a porta publicada da API. `DATABASE_PORT` muda a porta do Postgres no host. Sem essas variáveis, valem 3000, 5150 e 5432.

Telas:

| Endereço | O que faz |
| --- | --- |
| `/` | Lista nome, preço e quantidade. A busca por nome usa `?name=`. Produto sem estoque aparece como ESGOTADO e não entra no carrinho. No carrinho dá para mudar a quantidade, remover o item, ver o subtotal e o total. A quantidade não passa do estoque. |
| `/meus-pedidos` | Histórico das compras, com data, total e itens. |
| `/painel-do-admin` | Cadastro, edição e exclusão de produtos. |

O carrinho fica no frontend até o clique em finalizar. Depois de uma compra aceita, a tela esvazia o carrinho, mostra a confirmação e atualiza o estoque. Se a API recusar, a tela mostra a mensagem devolvida, com o produto que não tem estoque.

## Como rodar os testes

Na raiz, também só com Docker:

```bash
docker compose --profile test run --rm --build test
```

O comando sobe o Postgres do Compose, cria o banco `supermarket_test` se ele ainda não existir, sincroniza as tabelas e roda o Vitest. O `docker compose up` deixa os testes de fora.

A suíte cobre, entre outros casos:

- compra aceita, com o preço lido no banco e a baixa do estoque;
- compra recusada por falta de estoque, sem gravar pedido e sem alterar estoque;
- dados inválidos, como carrinho vazio e quantidade zero ou negativa, respondidos com `400`;
- duas compras ao mesmo tempo pela última unidade: uma segue, a outra recebe `409`.

No GitHub Actions, o workflow `.github/workflows/tests.yml` sobe um Postgres 17 e roda `npm test` em push e pull request.

## Rotas da API

O corpo é JSON. Sucesso devolve `{ "data": ... }`. `DELETE` responde `204` sem corpo. Erro devolve `{ "message": "..." }`. Falha inesperada responde `500` com `{ "message": "Erro interno ao processar a requisição." }`.

Preço e total saem do banco, como string com duas casas (`"22.90"`). O corpo da compra não envia preço. A soma é feita em centavos a partir do preço gravado, então `0.10 + 0.20` resulta em `"0.30"`.

Produto:

```json
{
  "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "name": "Arroz branco 5kg",
  "price": "22.90",
  "stock": 40,
  "createdAt": "2026-12-10T17:00:00.000Z",
  "updatedAt": "2026-12-10T17:00:00.000Z"
}
```

Pedido, com os itens em `OrderItems` e o produto de cada item só com `id` e `name`:

```json
{
  "id": "8b3d1c2a-9f40-4e1a-9c3d-1a2b3c4d5e6f",
  "total": "0.30",
  "createdAt": "2026-12-10T17:05:00.000Z",
  "updatedAt": "2026-12-10T17:05:00.000Z",
  "OrderItems": [
    {
      "id": "11111111-1111-4111-8111-111111111111",
      "orderId": "8b3d1c2a-9f40-4e1a-9c3d-1a2b3c4d5e6f",
      "productId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "quantity": 1,
      "unitPrice": "0.10",
      "Product": {
        "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        "name": "Produto A"
      }
    }
  ]
}
```

### Produtos

| Método | Caminho | Recebe | Devolve |
| --- | --- | --- | --- |
| `GET` | `/products` | Query opcional `name`. Com texto, a busca é parcial e ignora maiúsculas. Sem `name`, devolve a lista inteira, em ordem alfabética. | `200` `{ "data": [ produto, ... ] }` |
| `GET` | `/products/:id` | UUID na URL. | `200` `{ "data": produto }`. `400` se o id não é UUID. `404` se o produto não existe. |
| `POST` | `/products` | `{ "name": "Leite integral 1L", "price": 5.49, "stock": 50 }`. `name` com no mínimo 5 caracteres, `price` número maior que zero, `stock` inteiro zero ou maior. | `201` `{ "data": produto }`, com `price` em string. `400` se algum campo é inválido. |
| `PATCH` | `/products/:id` | Pelo menos um entre `name`, `price` e `stock`. Exemplo: `{ "price": 3.5 }`. | `200` `{ "data": produto }`. Campos omitidos permanecem. `400` para id ou corpo inválido. `404` se o produto não existe. |
| `DELETE` | `/products/:id` | UUID na URL. | `204` sem corpo. `400` se o id não é UUID. `404` se o produto não existe. |

### Pedidos

| Método | Caminho | Recebe | Devolve |
| --- | --- | --- | --- |
| `GET` | `/orders` | Nada. | `200` `{ "data": [ pedido, ... ] }`, da compra mais recente para a mais antiga, com data, total e itens. |
| `GET` | `/orders/:id` | UUID na URL. | `200` `{ "data": pedido }`, itens do mais antigo para o mais novo. `400` se o id não é UUID. `404` se o pedido não existe. |
| `POST` | `/orders` | `{ "data": [ { "productId": "<uuid>", "quantity": 1 } ] }`. `data` com pelo menos um item. `productId` é UUID. `quantity` é inteiro maior que zero. O mesmo produto não pode repetir. | `201` `{ "data": pedido }`. O `unitPrice` é o preço do produto no banco. O `total` é a soma. O estoque de cada produto diminui. |
| `PATCH` | `/orders/:id` | O mesmo corpo do `POST /orders`. Substitui os itens e ajusta o estoque pela diferença. O preço unitário passa a ser o preço atual do produto. | `200` `{ "data": pedido }`. Se a nova quantidade não cabe, o pedido e o estoque ficam como estavam. |
| `DELETE` | `/orders/:id` | UUID na URL. | `204` sem corpo. Apaga o pedido, apaga os itens e devolve as quantidades ao estoque. `400` se o id não é UUID. `404` se o pedido não existe. |

Erros do `POST /orders` e do `PATCH /orders/:id`:

| Status | Quando | `message` |
| --- | --- | --- |
| `400` | Carrinho vazio | `O carrinho não pode estar vazio!` |
| `400` | Quantidade zero ou negativa | `A quantidade deve ser positivo!` |
| `400` | Quantidade com decimal | `A quantidade deve ser um número inteiro!` |
| `400` | `productId` que não é UUID | `ID do produto inválido` |
| `400` | O mesmo produto repetido | `O carrinho não pode repetir o mesmo produto.` |
| `404` | Algum produto não existe | `Produtos não encontrado: <uuid>` |
| `409` | Estoque insuficiente | `A quantidade pedida não cabe no estoque de: <nome>` |

No `404` e no `409`, o pedido não é criado e o estoque dos outros itens permanece igual. Cada mensagem de validação, campo a campo, está em [backend/README.md](backend/README.md).

## Decisões

### Por que escolhi o Vitest?

Escolhi o Vitest principalmente por já ter mais familiaridade com a ferramenta. Já tinha estudado e utilizado em outros cursos e projetos, então me sinto mais seguro para configurar, desenvolver e resolver possíveis problemas.

Outro motivo foi minha preocupação em evitar que novas alterações acabassem quebrando funcionalidades que já estavam prontas. Por isso, procurei criar os testes junto com as rotas, controllers e casos de uso, validando cada funcionalidade conforme ia desenvolvendo.

Também pensei um pouco mais pra frente e decidi implementar o CI/CD, mesmo não sendo uma exigência do desafio. Aproveitei para configurar um `prebuild`, que executa todos os testes automaticamente antes de gerar o build.

A ideia é simples: evitar esquecer de rodar os testes manualmente e ter mais segurança de que a aplicação está funcionando antes de gerar uma nova versão.

### Por que escolhi o Zod?

Escolhi o Zod principalmente pela facilidade de validar os dados que a API recebe e também pela integração com TypeScript.

Antigamente, fazer essas validações manualmente acabava gerando muito código repetitivo, tendo que verificar campo por campo. Com o Zod, consigo centralizar essas regras em schemas e reutilizá-los em diferentes partes do projeto.

Outro ponto que pesou bastante na minha escolha foi poder criar as validações e depois extrair os tipos automaticamente com `z.infer`, sem precisar ficar criando tudo duas vezes.

No final, minha intenção foi deixar a API mais segura e previsível, garantindo que os JSONs recebidos nas requisições estejam de acordo com o que a aplicação realmente espera, evitando que dados inválidos cheguem até os controllers e casos de uso.

### Por que escolhi o padrão Use Case?

Escolhi o padrão Use Case principalmente pelo encapsulamento e pela organização das regras de negócio. Com ele, consigo deixar cada responsabilidade isolada em sua própria classe, facilitando a manutenção e os testes.

Também consigo trabalhar com interfaces para tipar e injetar dependências, reduzindo o acoplamento entre as implementações. Isso deixa o projeto mais flexível, porque futuramente posso substituir alguma implementação ou integrar outros sistemas sem precisar alterar toda a estrutura da aplicação.

No geral, a ideia foi deixar o código mais organizado, reutilizável e fácil de testar e evoluir.

### Por que implementei CI/CD no projeto?

Principalmente para ganhar mais experiência, já que é um assunto que venho estudando há algum tempo e que também já tive contato no mercado de trabalho.

Quis deixar o projeto o mais profissional possível, então utilizei meus conhecimentos de CI/CD junto com a ajuda da IA, implementando aquilo que estava ao meu alcance.

Além disso, também coloquei o backend em produção utilizando o Railway, para ter uma API realmente hospedada e acessível, colocando em prática conceitos de automação e deploy.

### Por que escolhi o React Query?

Escolhi o React Query principalmente por ser uma biblioteca bastante utilizada no mercado e também para ganhar mais experiência com a ferramenta.

Além disso, ela facilita muito o trabalho com APIs, principalmente no gerenciamento de requisições, cache e armazenamento temporário dos dados. Com isso, consigo evitar requisições desnecessárias, melhorar a performance e deixar a aplicação mais eficiente.

### Por que escolhi o Zustand?

Escolhi o Zustand principalmente pela simplicidade e facilidade de gerenciar os estados da aplicação. Com ele, consigo organizar melhor o compartilhamento de dados entre os componentes, sem precisar de muita complexidade.

Também consigo ganhar produtividade, além de facilitar a manutenção, documentação e os testes. Outro ponto é que, utilizando seletores, consigo evitar renderizações desnecessárias e melhorar a performance da aplicação.

### Regras da compra

O preço unitário e o total nascem no servidor. O `POST /orders` lê o `DECIMAL` do produto, converte para centavos, multiplica pela quantidade e grava a string com duas casas. O valor enviado pelo frontend não entra nessa conta.

A compra roda numa transação. As linhas dos produtos são travadas antes da baixa. Produto ausente ou estoque curto desfaz a transação inteira: nenhum pedido é gravado e nenhum estoque muda. A coluna `stock` também tem `CHECK (stock >= 0)`.

O carrinho vive no Zustand, na memória da aba, e só vai para o banco no finalizar.

Busca por nome e o painel de administração entraram como extras do enunciado. A listagem de compras em `/meus-pedidos` é a tela de histórico pedida.

## O que ficou faltando ou faria com mais tempo

### O que poderia ter melhorado no projeto?

Acredito que poderia ter explorado melhor o uso do RabbitMQ, principalmente no backend. Vejo que ele teria agregado bastante valor ao fluxo de produtos e pedidos, permitindo trabalhar com processamento assíncrono e desacoplar algumas operações.

Com isso, conseguiria organizar melhor a comunicação entre os processos, melhorar o controle das operações e deixar a aplicação mais preparada para crescer futuramente.

Além disso, no frontend, poderia ter utilizado o React Hook Form para organizar melhor o gerenciamento dos formulários, principalmente nas funcionalidades de criação, edição e exclusão de produtos.

Com ele, teria mais controle sobre os valores, validações e estados dos formulários, deixando os componentes mais organizados e facilitando a manutenção do projeto.

### Por que não implementei testes no frontend?

Inicialmente, tentei utilizar o Cypress, mas acabei enfrentando alguns conflitos. Cheguei a considerar o Playwright, mas, pelo tempo disponível e considerando que o backend já estava bem testado, optei por priorizar a conclusão das funcionalidades.

Também tive pouco tempo para desenvolver o projeto, principalmente por conciliar com o trabalho. Acabei deixando algumas ideias de lado para conseguir entregar tudo.

Mas acredito que os testes no frontend teriam agregado bastante, principalmente nos componentes da Home, criação de usuários e nos estados gerenciados pelo Zustand.

### Itens do enunciado que ficaram de fora

- Paginação na lista de produtos.
- Carrinho mantido depois de recarregar a página. Hoje o estado some quando a aba fecha.

## Uso de IA

### Como utilizei a IA durante o desenvolvimento?

Utilizei principalmente o Cursor IA como uma ferramenta de apoio ao desenvolvimento. Antes de começar, planejei a estrutura do projeto, as funcionalidades e o que poderia ou não ser implementado. Também fiz revisões de ponta a ponta para identificar possíveis melhorias.

Durante o desenvolvimento, fui trabalhando feature por feature, sempre consultando a IA, revisando o código, testando e fazendo commits e Pull Requests no GitHub. Não deixei a IA desenvolver tudo de uma vez. Preferi construir aos poucos, validando cada etapa antes de avançar.

Para mim, a IA foi muito mais uma ferramenta de aprendizado e produtividade do que simplesmente uma forma de gerar código. Inclusive, me ajudou a conhecer bibliotecas e tecnologias que ainda não dominava, principalmente na configuração do CI/CD e no deploy utilizando Railway.
