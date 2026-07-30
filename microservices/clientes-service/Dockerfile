# -----------------------------------------------------------------------------
# Etapa 1: Construcción y descarga de dependencias
# -----------------------------------------------------------------------------
FROM node:22-alpine AS builder

# Definir el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar los archivos de configuración de dependencias
COPY package*.json ./

# Instalar todas las dependencias (incluyendo devDependencies si fueran necesarias)
RUN npm install

# Copiar todo el código fuente del microservicio al contenedor
COPY . .

# -----------------------------------------------------------------------------
# Etapa 2: Entorno de ejecución final ultra ligero para Producción
# -----------------------------------------------------------------------------
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./

# ASEGÚRATE DE QUE ESTA LÍNEA ESTÉ AQUÍ:
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/src ./src

EXPOSE 3001

CMD ["node", "src/main.js"]