# --- Этап 1: Сборка приложения ---
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# --- Этап 2: API + раздача статики ---
FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY server/server.mjs ./server.mjs

# Статическая сборка сайта из первого этапа
COPY --from=builder /app/dist /app/public

EXPOSE 3000

CMD ["node", "server.mjs"]