FROM node:25.2.0-bookworm-slim AS build

WORKDIR /app

COPY package.json package-lock.json .npmrc ./
COPY tsconfig.json tsconfig.build.json ./

RUN npm ci

COPY src ./src

RUN npx tsc -p tsconfig.build.json

FROM node:25.2.0-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json .npmrc ./

RUN npm ci --omit=dev

COPY --from=build /app/dist ./dist

EXPOSE 5150

CMD ["node", "dist/index.js"]
