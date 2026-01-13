FROM node:18-alpine

RUN apk add --no-cache \
    chromium \
    ca-certificates

WORKDIR /app

COPY package*.json ./

RUN npm ci --only=production

COPY . .

ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

CMD ["npm", "start"]