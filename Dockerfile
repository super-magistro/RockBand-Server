FROM node:24.7.0-alpine3.22

WORKDIR /app

COPY src /src
COPY test /test
COPY public /public
COPY package*.json ./

RUN npm install

EXPOSE 3000
CMD ["node", "server.js"]
