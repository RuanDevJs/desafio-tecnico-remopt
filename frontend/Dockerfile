FROM node:26.15.0-bookworm-slim AS build

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json .npmrc ./

RUN npm ci --engine-strict=false

COPY . .

# O rewrite de /api/backend fica gravado neste build. Na rede do Compose a API é o serviço `api`.
ARG API_URL=http://api:5150
ENV API_URL=${API_URL}

RUN npm run build

FROM node:26.15.0-bookworm-slim

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

ARG API_URL=http://api:5150
ENV API_URL=${API_URL}

COPY --from=build /app/public ./public
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static

EXPOSE 3000

CMD ["node", "server.js"]
