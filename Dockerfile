# syntax=docker/dockerfile:1
FROM node:20-slim AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

FROM node:20-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN groupadd -g 1001 nodejs && useradd -u 1001 -g nodejs appuser
COPY --from=builder /app/dist ./dist
COPY --from=deps /app/node_modules ./node_modules
RUN npm install -g serve
USER appuser
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]