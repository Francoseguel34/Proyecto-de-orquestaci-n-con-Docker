# Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copiamos package.json y package-lock (si existe) para layer caching
COPY package*.json ./

# Instalar sólo production deps (más ligero)
RUN npm install --production

# Copiar el resto del código
COPY . .

# Puerto que usa la app
EXPOSE 3000

# Comando por defecto
CMD ["node", "app.js"]
