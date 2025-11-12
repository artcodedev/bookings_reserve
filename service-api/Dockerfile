
FROM oven/bun:latest AS builder

WORKDIR /usr/src/app

RUN apt-get update -y && \
    apt-get install -y openssl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

COPY package.json bun.lock ./

RUN bun install --frozen-lockfile

COPY . .

RUN bun prisma generate

RUN bun run build 

FROM oven/bun:latest AS final

WORKDIR /usr/src/app

RUN apt-get update -y && \
    apt-get install -y openssl && \
    rm -rf /var/lib/apt/lists/*

COPY --from=builder /usr/src/app/package.json ./
COPY --from=builder /usr/src/app/bun.lock ./
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/prisma ./prisma 


EXPOSE 5000

CMD ["sh", "-c", "bun prisma migrate deploy && bun dist/main.js"]