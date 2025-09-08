FROM node:24.7.0-alpine3.22

WORKDIR /app

COPY src ./src
COPY test ./test
COPY public ./public
COPY package*.json ./

RUN addgroup -S nonroot \
    && adduser -S nonroot -G nonroot \
    && npm install --ignore-scripts

USER nonroot

EXPOSE 3000
CMD ["node", "/src/server.js"]
