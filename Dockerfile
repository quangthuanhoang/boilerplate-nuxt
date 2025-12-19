FROM docker.io/oven/bun:1 AS builder

ARG NODE_ENV='production'
ENV NODE_ENV=${NODE_ENV}

WORKDIR /app

# 1. Copy các file cần thiết để install
COPY package.json bun.lock ./
COPY tsconfig.json ./

# 2. Cài dependency — bước này sẽ được cache lại nếu package.json / bun.lockb không đổi
RUN bun install

# 3. Copy phần source code còn lại
COPY . .

# 4. Build app
RUN bun run build
RUN chmod -R a+rX .output

FROM docker.io/oven/bun:1 AS runner
WORKDIR /app

COPY --from=builder /app/.output/public ./public
COPY --from=builder /app/.output/server ./server

ENV PORT=3000
EXPOSE 3000

# chạy server Nitro
CMD ["bun", "./server/index.mjs"]
