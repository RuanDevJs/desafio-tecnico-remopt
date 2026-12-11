# Frontend (Next.js)

Interface do mercado online. O cliente fala com a API do backend por um proxy do Next.js, em `/api/backend`, porque a API não envia CORS.

Endereço local: `http://localhost:3000`.

## Versões

| Peça             | Versão                                                                 |
| ---------------- | ---------------------------------------------------------------------- |
| Node.js          | 26.15.0 LTS (`frontend/.nvmrc`, `.tool-versions` e `engines`)          |
| npm              | 11.21.3                                                                |
| Next.js          | 16.5.1 (App Router)                                                    |
| React            | 19.3.1                                                                 |
| TypeScript       | 6.0.3                                                                  |
| Material UI      | 9.6.0                                                                  |
| TanStack Query   | 5.108.7                                                                |
| Axios            | 1.22.0                                                                 |
| Zustand          | 5.1.0                                                                  |

O backend continua em Node.js 25.2.0. O frontend usa o LTS ativo porque a linha 25 não recebe mais correção e o Next.js 16 exige apenas Node `>= 20.9.0`.

O TypeScript do backend é o 7.0.2. Aqui a versão é a 6.0.3: o ESLint do Next.js 16 aceita TypeScript `>= 4.8.4 < 6.1.0`.

## Variáveis de ambiente

O modelo está em `frontend/.env.example`. Sem o arquivo, o padrão é `http://localhost:5150`.

| Variável | Obrigatória | Exemplo                  | Uso                                              |
| -------- | ----------- | ------------------------ | ------------------------------------------------ |
| `API_URL` | não        | `http://localhost:5150`  | Destino do rewrite `/api/backend/*`, no servidor |

No navegador, o Axios chama `/api/backend`. No servidor, chama `API_URL` direto.

No Docker Compose, `API_URL` é `http://api:5150`: `api` é o nome do serviço na rede do Compose, e `localhost` dentro do container seria o próprio frontend. O rewrite é definido no build da imagem. Mudou `SERVER_PORT`? Suba de novo com `--build`.

## Docker

Na raiz do repositório:

```bash
docker compose up --build
```

Esse comando sobe o Postgres, a API e esta tela. Nada além do Docker precisa estar instalado. A tela abre em `http://localhost:3000`. A API responde em `http://localhost:5150`. `WEB_PORT` muda só a porta publicada da tela.

## Scripts

Os comandos npm rodam dentro de `frontend/`, depois de `npm ci`.

| Comando            | O que faz                                      |
| ------------------ | ---------------------------------------------- |
| `npm run dev`      | Sobe o Next.js em desenvolvimento              |
| `npm run build`    | Gera o build de produção                       |
| `npm start`        | Sobe o build de produção                       |
| `npm run lint`     | Roda o ESLint                                  |
| `npm run typecheck`| Gera os tipos de rota e confere com `tsc --noEmit` |

## Estrutura

```text
frontend/
├── public/
├── src/
│   ├── app/             rotas, layout e providers
│   ├── components/
│   ├── hooks/
│   ├── services/        Axios e QueryClient
│   ├── stores/          uma store Zustand por arquivo
│   └── types/
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
├── Dockerfile
└── .dockerignore
```

Cada store Zustand é um módulo próprio, com `create` de `zustand`. Não há store global única.
