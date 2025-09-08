FROM node:24.7.0-alpine3.22

WORKDIR ./app
COPY . .

EXPOSE 3000
RUN npm install
CMD ["node", "server.js"]
