FROM node:20-alpine@sha256:c0a3badbd8a0a760de903e00cedbca94588e609299820557e72cba2a53dbaa2c AS deps

RUN apk add --no-cache libc6-compat
WORKDIR /app

# Add pnpm installation for dependency stage
RUN corepack enable && corepack prepare pnpm@latest --activate

COPY package.json pnpm-lock.yaml* ./

RUN ls -la

RUN if [ -f pnpm-lock.yaml ]; then \
        echo "Found pnpm-lock.yaml, installing with frozen lockfile" && \
        pnpm install --frozen-lockfile; \
    else \
        echo "pnpm-lock.yaml not found, generating new lockfile" && \
        pnpm install; \
    fi

FROM node:20-alpine@sha256:c0a3badbd8a0a760de903e00cedbca94588e609299820557e72cba2a53dbaa2c AS builder
WORKDIR /app

# Accept build arguments for NEXT_PUBLIC variables
ARG NEXT_PUBLIC_GRAPHQL_API_URL
ARG NEXT_PUBLIC_AGORA_APP_ID
ARG NEXT_PUBLIC_AGORA_APP_WHITEBOARD_IDENTIFIER
ARG NEXT_PUBLIC_AGORA_CHAT_APP_ID

# Set environment variables from build args
ENV NEXT_PUBLIC_GRAPHQL_API_URL=$NEXT_PUBLIC_GRAPHQL_API_URL
ENV NEXT_PUBLIC_AGORA_APP_ID=$NEXT_PUBLIC_AGORA_APP_ID
ENV NEXT_PUBLIC_AGORA_APP_WHITEBOARD_IDENTIFIER=$NEXT_PUBLIC_AGORA_APP_WHITEBOARD_IDENTIFIER
ENV NEXT_PUBLIC_AGORA_CHAT_APP_ID=$NEXT_PUBLIC_AGORA_CHAT_APP_ID

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1
ENV NEXT_OUTPUT_STANDALONE true
ENV NEXT_OUTPUT_TRACING true

RUN corepack enable && corepack prepare pnpm@latest --activate

# Debug: Print environment variables during build
RUN echo "Build-time environment variables:"
RUN echo "NEXT_PUBLIC_GRAPHQL_API_URL=$NEXT_PUBLIC_GRAPHQL_API_URL"
RUN echo "NEXT_PUBLIC_AGORA_APP_ID=$NEXT_PUBLIC_AGORA_APP_ID"

# Added verbose logging to see more details about the build failure
RUN set -x && pnpm build || (echo "Build failed with error $?" && exit 1)

FROM node:20-alpine@sha256:c0a3badbd8a0a760de903e00cedbca94588e609299820557e72cba2a53dbaa2c AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup -S -g 1001 nodejs && \
    adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]