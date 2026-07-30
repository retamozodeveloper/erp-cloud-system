# -----------------------------------------------------------------------------
# Etapa 1: Construcción y descarga de dependencias
# -----------------------------------------------------------------------------
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install
COPY . .

# -----------------------------------------------------------------------------
# Etapa 2: Entorno de ejecución final para Producción
# -----------------------------------------------------------------------------

FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Copiamos las configuraciones
COPY package*.json ./

# TRUCO: Copiamos los node_modules de la etapa builder de forma explícita
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/src ./src

EXPOSE 3002

CMD ["node", "src/main.js"]