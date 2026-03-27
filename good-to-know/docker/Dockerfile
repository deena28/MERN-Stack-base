# Build stage
FROM node:20-alpine AS builder
WORKDIR /app

# Server dependencies
COPY server/package*.json ./server/
RUN cd server && npm ci

# Client dependencies
COPY client/package*.json ./client/
RUN cd client && npm ci

# Build server
COPY server/ ./server/
RUN cd server && npm run build

# Build client
COPY client/ ./client/
RUN cd client && npm run build

# Production stage
FROM node:20-alpine
WORKDIR /app

COPY --from=builder /app/server/package*.json ./server/
COPY --from=builder /app/server/dist ./server/dist
RUN cd server && npm ci --omit=dev

# Serve client build from Express
COPY --from=builder /app/client/dist ./server/public

EXPOSE 3001

CMD ["node", "server/dist/server.js"]
