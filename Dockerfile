FROM node:18-alpine

WORKDIR /app

RUN apk add --no-cache \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    ttf-dejavu \
    dumb-init

COPY package*.json ./

RUN npm ci --only=production

COPY . .

RUN mkdir -p resource/documentos resource/imagenes

CMD ["npm", "start"]