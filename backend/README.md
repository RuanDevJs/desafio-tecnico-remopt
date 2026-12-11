# API Backend (Node.js)

API HTTP do mercado online. O cliente lista produtos, envia o carrinho e a API registra a compra, grava o preço daquele momento e baixa o estoque. A compra é tudo ou nada: se um item não fecha, nada é gravado e nenhum estoque muda.

Endereço local, com a porta padrão do Compose: `http://localhost:5150`.

O corpo das requisições é JSON (`Content-Type: application/json`). Não há autenticação. A API não envia cabeçalhos de CORS.

Sucesso devolve `{ "data": ... }`, exceto o `DELETE`, que responde `204` sem corpo. Erro devolve `{ "message": "..." }`.

Preço e total saem do banco, como string com duas casas (`"22.90"`). O corpo da compra não aceita preço. O total é calculado em centavos a partir do preço gravado no produto, então `0.10 + 0.20` resulta em `"0.30"`.

## Versões

| Peça       | Versão                                                  |
| ---------- | ------------------------------------------------------- |
| Node.js    | 25.2.0 (`backend/.nvmrc` e `engines` do `package.json`) |
| TypeScript | 7.0.2                                                   |
| Express    | 5.3.0                                                   |
| PostgreSQL | 17 (imagem `postgres:17-alpine`)                        |
| Sequelize  | 6.37.8                                                  |
| Zod        | 4.6.7                                                   |
| Vitest     | 4.1.12                                                  |

## Banco de dados

PostgreSQL 17, acessado com Sequelize. Na subida da API o `sync` cria ou ajusta as tabelas e o seed insere os produtos de exemplo que ainda não existem (busca pelo nome, sem duplicar).

### `products`

| Coluna      | Tipo             | Regra                                           |
| ----------- | ---------------- | ----------------------------------------------- |
| `id`        | UUID             | Chave primária, gerada pela API                 |
| `name`      | texto            | Obrigatório                                     |
| `price`     | `DECIMAL(10, 2)` | Obrigatório. Na resposta, string com duas casas |
| `stock`     | inteiro          | Obrigatório. `CHECK (stock >= 0)`               |
| `createdAt` | data             |                                                 |
| `updatedAt` | data             |                                                 |

### `orders`

| Coluna      | Tipo             | Regra                                 |
| ----------- | ---------------- | ------------------------------------- |
| `id`        | UUID             | Chave primária                        |
| `total`     | `DECIMAL(10, 2)` | Soma dos itens, calculada no servidor |
| `createdAt` | data             | Data da compra                        |
| `updatedAt` | data             |                                       |

### `order_items`

| Coluna      | Tipo             | Regra                                 |
| ----------- | ---------------- | ------------------------------------- |
| `id`        | UUID             | Chave primária                        |
| `orderId`   | UUID             | Pedido                                |
| `productId` | UUID             | Produto                               |
| `quantity`  | inteiro          | Quantidade comprada                   |
| `unitPrice` | `DECIMAL(10, 2)` | Preço do produto no momento da compra |
| `createdAt` | data             |                                       |
| `updatedAt` | data             |                                       |

Um pedido tem vários itens. Um produto aparece em vários itens. Na resposta, os itens vêm em `OrderItems` e cada item traz `Product` só com `id` e `name`.

### Produtos de exemplo

Quinze produtos, estoques diferentes, um deles esgotado.

| Nome                    | Preço | Estoque |
| ----------------------- | ----- | ------- |
| Arroz branco 5kg        | 22.90 | 40      |
| Feijão carioca 1kg      | 8.50  | 30      |
| Açúcar refinado 1kg     | 4.79  | 25      |
| Café torrado 500g       | 18.90 | 15      |
| Leite integral 1L       | 5.49  | 50      |
| Óleo de soja 900ml      | 7.29  | 20      |
| Macarrão espaguete 500g | 4.39  | 35      |
| Farinha de trigo 1kg    | 5.19  | 18      |
| Sal refinado 1kg        | 2.49  | 60      |
| Molho de tomate 340g    | 3.29  | 22      |
| Biscoito cream cracker  | 4.99  | 12      |
| Sabão em pó 1kg         | 12.90 | 8       |
| Papel higiênico 12un    | 18.50 | 10      |
| Detergente neutro 500ml | 2.79  | 16      |
| Achocolatado 400g       | 9.90  | 0       |

## Variáveis de ambiente

A API lê `.env.dev`, `.env.test` ou `.env.prod`, conforme `NODE_ENV`. Em `dev` e `test`, o arquivo sobrescreve o ambiente. O modelo está em `backend/.env.example`.

| Variável            | Obrigatória | Exemplo                | Uso                                                          |
| ------------------- | ----------- | ---------------------- | ------------------------------------------------------------ |
| `NODE_ENV`          | sim         | `dev`                  | `dev`, `test` ou `prod`. Escolhe o arquivo de ambiente       |
| `SERVER_HOST`       | sim         | `localhost`            | Interface em que a API escuta. No Compose, `0.0.0.0`         |
| `SERVER_PORT`       | sim         | `5150`                 | Porta da API                                                 |
| `DATABASE_HOST`     | não         | `localhost`            | Host do Postgres. Padrão `localhost`. No Compose, `postgres` |
| `DATABASE_PORT`     | sim         | `1984`                 | Porta do Postgres vista por quem conecta                     |
| `DATABASE_USERNAME` | sim         | `root`                 | Usuário                                                      |
| `DATABASE_PASSWORD` | sim         | `123456`               | Senha                                                        |
| `DATABASE_NAME`     | sim         | `supermarket_database` | Nome do banco. Os testes Docker usam `supermarket_test`      |

No Compose, se `DATABASE_PORT` não estiver definida, o Postgres é publicado em **5432**, a API em **5150** e a tela em **3000**. Um `.env` na raiz do repositório entra nessa interpolação. O `backend/.env.example` usa a porta **1984** no host: quem for rodar `npm run dev` contra o Compose precisa publicar o banco nessa porta, ou ajustar `DATABASE_PORT` nos dois lados.

## Scripts

Os comandos npm rodam dentro de `backend/`, depois de `npm ci`. O Compose roda na raiz do repositório.

### npm

| Comando               | O que faz                                                                                          |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| `npm run dev`         | Sobe a API em modo desenvolvimento, com reload (`NODE_ENV=dev`)                                    |
| `npm run build`       | Roda a suíte e, se ela passar, compila para `dist/`                                                |
| `npm start`           | Sobe a compilação (`NODE_ENV=prod`, `node dist/index.js`)                                          |
| `npm test`            | Roda o Vitest uma vez (`NODE_ENV=test`)                                                            |
| `npm run test:docker` | Cria o banco de teste, sincroniza as tabelas e roda `npm test`. É o comando de dentro do container |

`npm run dev` local precisa do Postgres acessível nas variáveis de `.env.dev`. `npm test` local precisa do Postgres nas variáveis de `.env.test`.

### Docker

Na raiz do repositório:

```bash
docker compose up --build
```

Sobe o Postgres, a API e o frontend. As tabelas e o seed acontecem na subida da API. A tela abre em `http://localhost:3000` quando `WEB_PORT` não é alterada. A API fica em `http://localhost:5150` quando `SERVER_PORT` não é alterada.

### Testes

Pelo Docker, também na raiz, sem Node instalado na máquina:

```bash
docker compose --profile test run --rm --build test
```

Esse comando sobe o Postgres do Compose, cria o banco `supermarket_test` se ele ainda não existir, sincroniza as tabelas e roda o Vitest. O `docker compose up` não executa os testes.

No GitHub Actions, o workflow `.github/workflows/tests.yml` sobe um Postgres 17, cria as tabelas e roda `npm test` em push e pull request.

## Forma das respostas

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

Pedido, com itens:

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
      "createdAt": "2026-12-10T17:05:00.000Z",
      "updatedAt": "2026-12-10T17:05:00.000Z",
      "Product": {
        "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        "name": "Arroz branco 5kg"
      }
    }
  ]
}
```

Erro:

```json
{ "message": "Produto não encontrado." }
```

Falha inesperada, em qualquer rota:

```json
{ "message": "Erro interno ao processar a requisição." }
```

Status `500`.

## Produtos

### `GET /products`

Lista os produtos em ordem alfabética do nome.

Query opcional: `name`. Com texto, a busca é parcial e ignora maiúsculas. `GET /products?name=arroz` encontra "Arroz branco 5kg". Sem `name`, ou só com espaços, devolve a lista inteira.

`200`

```json
{
  "data": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "name": "Arroz branco 5kg",
      "price": "22.90",
      "stock": 40,
      "createdAt": "2026-12-10T17:00:00.000Z",
      "updatedAt": "2026-12-10T17:00:00.000Z"
    }
  ]
}
```

### `GET /products/:id`

Um produto pelo UUID.

`200`: `{ "data": { ...produto } }`.

| Status | Quando                       | `message`                 |
| ------ | ---------------------------- | ------------------------- |
| 400    | `id` não é UUID              | `ID do produto inválido.` |
| 404    | UUID válido, produto ausente | `Produto não encontrado.` |

### `POST /products`

Cria um produto. O preço numérico é gravado com duas casas.

```json
{
  "name": "Leite integral 1L",
  "price": 5.49,
  "stock": 50
}
```

| Campo   | Tipo   | Regra                  |
| ------- | ------ | ---------------------- |
| `name`  | string | Mínimo de 5 caracteres |
| `price` | number | Maior que zero         |
| `stock` | number | Inteiro, zero ou maior |

`201`: `{ "data": { ...produto } }`, com `price` em string (`"5.49"`).

| Status | Quando                                 | `message`                                               |
| ------ | -------------------------------------- | ------------------------------------------------------- |
| 400    | Nome com menos de 5 caracteres         | `O nome do produto deve conter no mínimo 5 caracteres!` |
| 400    | Nome ausente ou de outro tipo          | `Invalid input: expected string, received undefined`    |
| 400    | Preço zero, negativo ou ausente        | `O preço deve ser maior que zero.`                      |
| 400    | Preço enviado como string              | `Invalid input: expected number, received string`       |
| 400    | Estoque negativo                       | `O estoque não pode ser negativo.`                      |
| 400    | Estoque com decimal, por exemplo `1.5` | `Invalid input: expected int, received number`          |
| 400    | Estoque ausente                        | `Invalid input: expected number, received undefined`    |

### `PATCH /products/:id`

Atualiza só os campos enviados. Pelo menos um entre `name`, `price` e `stock`.

```json
{ "price": 3.5 }
```

`200`: `{ "data": { ...produto } }`. Campos omitidos permanecem. O preço enviado vira string com duas casas.

| Status | Quando                                           | `message`                                   |
| ------ | ------------------------------------------------ | ------------------------------------------- |
| 400    | `id` não é UUID                                  | `ID do produto inválido.`                   |
| 400    | Corpo sem nenhum campo                           | `Informe ao menos um campo para atualizar.` |
| 400    | Mesmas regras de nome, preço e estoque do `POST` | A mensagem do campo inválido                |
| 404    | Produto ausente                                  | `Produto não encontrado.`                   |

### `DELETE /products/:id`

Remove o produto.

`204`, sem corpo.

| Status | Quando          | `message`                 |
| ------ | --------------- | ------------------------- |
| 400    | `id` não é UUID | `ID do produto inválido.` |
| 404    | Produto ausente | `Produto não encontrado.` |

## Pedidos

### `GET /orders`

Histórico das compras, da mais recente para a mais antiga. Cada pedido traz data, total e itens.

`200`

```json
{
  "data": [
    {
      "id": "8b3d1c2a-9f40-4e1a-9c3d-1a2b3c4d5e6f",
      "total": "10.90",
      "createdAt": "2026-12-10T17:05:00.000Z",
      "updatedAt": "2026-12-10T17:05:00.000Z",
      "OrderItems": [
        {
          "id": "11111111-1111-4111-8111-111111111111",
          "orderId": "8b3d1c2a-9f40-4e1a-9c3d-1a2b3c4d5e6f",
          "productId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
          "quantity": 1,
          "unitPrice": "10.90",
          "createdAt": "2026-12-10T17:05:00.000Z",
          "updatedAt": "2026-12-10T17:05:00.000Z",
          "Product": {
            "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
            "name": "Café torrado 500g"
          }
        }
      ]
    }
  ]
}
```

### `GET /orders/:id`

Um pedido, com os itens em ordem de criação.

`200`: `{ "data": { ...pedido } }`.

| Status | Quando          | `message`                |
| ------ | --------------- | ------------------------ |
| 400    | `id` não é UUID | `ID do pedido inválido.` |
| 404    | Pedido ausente  | `Pedido não encontrado.` |

### `POST /orders`

Fecha a compra. O servidor confere se cada produto existe, trava as linhas do estoque e só então grava o pedido, os itens e a baixa. O `unitPrice` de cada item é o preço do produto no banco. O `total` é a soma desses preços vezes a quantidade.

```json
{
  "data": [
    { "productId": "3fa85f64-5717-4562-b3fc-2c963f66afa6", "quantity": 1 },
    { "productId": "8b3d1c2a-9f40-4e1a-9c3d-1a2b3c4d5e6f", "quantity": 2 }
  ]
}
```

| Campo              | Tipo   | Regra                        |
| ------------------ | ------ | ---------------------------- |
| `data`             | array  | Pelo menos um item           |
| `data[].productId` | string | UUID de um produto existente |
| `data[].quantity`  | number | Inteiro maior que zero       |

O mesmo `productId` não pode aparecer duas vezes. Quantidade acima do estoque recusa a compra inteira.

`201`: `{ "data": { ...pedido } }`. O estoque de cada produto diminui na quantidade comprada. Os itens vêm em `OrderItems`, do mais antigo para o mais novo.

Exemplo em que os preços no banco são `0.10` e `0.20`:

```json
{
  "data": {
    "id": "8b3d1c2a-9f40-4e1a-9c3d-1a2b3c4d5e6f",
    "total": "0.30",
    "createdAt": "2026-12-10T17:05:00.000Z",
    "updatedAt": "2026-12-10T17:05:00.000Z",
    "OrderItems": [
      {
        "productId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        "quantity": 1,
        "unitPrice": "0.10",
        "Product": {
          "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
          "name": "Produto A"
        }
      },
      {
        "productId": "8b3d1c2a-9f40-4e1a-9c3d-1a2b3c4d5e6f",
        "quantity": 1,
        "unitPrice": "0.20",
        "Product": {
          "id": "8b3d1c2a-9f40-4e1a-9c3d-1a2b3c4d5e6f",
          "name": "Produto B"
        }
      }
    ]
  }
}
```

| Status | Quando                               | `message`                                                                      |
| ------ | ------------------------------------ | ------------------------------------------------------------------------------ |
| 400    | Corpo sem `data`                     | `Invalid input: expected array, received undefined`                            |
| 400    | `data` vazio                         | `O carrinho não pode estar vazio!`                                             |
| 400    | `productId` não é UUID               | `ID do produto inválido`                                                       |
| 400    | Quantidade `0` ou negativa           | `A quantidade deve ser positivo!`                                              |
| 400    | Quantidade com decimal               | `A quantidade deve ser um número inteiro!`                                     |
| 400    | Quantidade ausente ou string         | `Invalid input: expected number, received undefined` ou `received string`      |
| 400    | O mesmo produto repetido no carrinho | `O carrinho não pode repetir o mesmo produto.`                                 |
| 404    | Algum produto não existe             | `Produtos não encontrado: <uuid>` (vários UUIDs separados por vírgula)         |
| 409    | Estoque não cobre a quantidade       | `A quantidade pedida não cabe no estoque de: <nome>` (vários nomes separados por vírgula) |

No `409` e no `404` de produto ausente, o pedido não é criado e o estoque dos outros itens permanece igual. Duas compras simultâneas do mesmo produto disputam a linha: só uma leva a última unidade; a outra recebe `409`.

### `PATCH /orders/:id`

Substitui os itens do pedido pelo carrinho enviado e ajusta o estoque pela diferença. O corpo é o mesmo do `POST /orders`. O preço unitário passa a ser o preço atual do produto. Se a nova quantidade não couber no estoque, o pedido e o estoque ficam como estavam.

`200`: `{ "data": { ...pedido } }`.

| Status | Quando                                | `message`                                 |
| ------ | ------------------------------------- | ----------------------------------------- |
| 400    | `id` não é UUID                       | `ID do pedido inválido.`                  |
| 400    | Carrinho inválido                     | As mesmas mensagens do `POST /orders`     |
| 404    | Pedido ausente                        | `Pedido não encontrado.`                  |
| 404    | Produto do novo carrinho ausente      | `Produtos não encontrado: <uuid>`         |
| 409    | Estoque insuficiente para a diferença | `A quantidade pedida não cabe no estoque de: <nome>` |

### `DELETE /orders/:id`

Apaga o pedido, apaga os itens e devolve as quantidades ao estoque.

`204`, sem corpo.

| Status | Quando          | `message`                |
| ------ | --------------- | ------------------------ |
| 400    | `id` não é UUID | `ID do pedido inválido.` |
| 404    | Pedido ausente  | `Pedido não encontrado.` |
