FROM node:23-alpine AS builder

WORKDIR /app

COPY package.json yarn.lock ./

RUN yarn install

COPY . .

CMD ["yarn", "dev"]
# CMD ["yarn", "dev", "--host", "0.0.0.0", "--port", "80"]