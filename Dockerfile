FROM node:18-alpine AS base

WORKDIR /app

COPY package.json pnpm-lock.yaml ./

RUN npm install -g pnpm
RUN pnpm install

COPY . .

RUN pnpm build

FROM node:18-alpine AS production
WORKDIR /app

COPY --from=base /app/package.json /app/pnpm-lock.yaml ./
COPY --from=base /app/.next ./.next
COPY --from=base /app/public ./public
COPY --from=base /app/src ./src

RUN npm install -g pnpm
RUN pnpm install --production

EXPOSE 3000

CMD ["npm", "start"]