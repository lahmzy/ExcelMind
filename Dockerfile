FROM node:20-alpine AS base
RUN apk add --no-cache libc6-compat
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Accept build arguments for NEXT_PUBLIC variables
ARG NEXT_PUBLIC_GRAPHQL_API_URL
ARG NEXT_PUBLIC_AGORA_APP_ID
ARG NEXT_PUBLIC_AGORA_APP_WHITEBOARD_IDENTIFIER
ARG NEXT_PUBLIC_AGORA_CHAT_APP_ID
ARG NEXT_PUBLIC_CLIENT_BASE_URL

# Set environment variables from build args
ENV NEXT_PUBLIC_GRAPHQL_API_URL=$NEXT_PUBLIC_GRAPHQL_API_URL
ENV NEXT_PUBLIC_AGORA_APP_ID=$NEXT_PUBLIC_AGORA_APP_ID
ENV NEXT_PUBLIC_AGORA_APP_WHITEBOARD_IDENTIFIER=$NEXT_PUBLIC_AGORA_APP_WHITEBOARD_IDENTIFIER
ENV NEXT_PUBLIC_AGORA_CHAT_APP_ID=$NEXT_PUBLIC_AGORA_CHAT_APP_ID
ENV NEXT_PUBLIC_CLIENT_BASE_URL=$NEXT_PUBLIC_CLIENT_BASE_URL

ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_OUTPUT_STANDALONE=true
ENV NEXT_OUTPUT_TRACING=true

RUN pnpm build

FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup -S -g 1001 nodejs && \
    adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
CMD ["node", "server.js"]
