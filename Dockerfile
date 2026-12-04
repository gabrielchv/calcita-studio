# syntax=docker/dockerfile:1

# One image definition for both builds:
#   docker build --build-arg APP=v1 -t calcita-v1 .
ARG APP=v1

FROM node:22-alpine AS builder
WORKDIR /repo
RUN apk add --no-cache libc6-compat

COPY package.json package-lock.json ./
COPY apps/v1/package.json apps/v1/package.json
COPY apps/v2/package.json apps/v2/package.json
RUN npm ci --no-audit --no-fund

COPY . .
ARG APP
ENV APP=${APP}
RUN npm run build -w "@calcita/${APP}"

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    PORT=8080 \
    HOSTNAME=0.0.0.0
ARG APP
ENV APP=${APP}

RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

# `outputFileTracingRoot` is the repo root, so the standalone bundle keeps the
# workspace layout (apps/<app>/server.js).
COPY --from=builder --chown=nextjs:nodejs /repo/apps/${APP}/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /repo/apps/${APP}/.next/static ./apps/${APP}/.next/static
COPY --from=builder --chown=nextjs:nodejs /repo/apps/${APP}/public ./apps/${APP}/public

USER nextjs
EXPOSE 8080

CMD ["sh", "-c", "node apps/$APP/server.js"]
