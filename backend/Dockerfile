FROM node:24-alpine AS builder

RUN corepack enable pnpm

WORKDIR /app

COPY package.json ./

RUN pnpm install

COPY . .
RUN pnpm run build


FROM node:24-alpine

RUN corepack enable pnpm

WORKDIR /app

COPY package.json ./

RUN pnpm install --prod

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/main.js"]