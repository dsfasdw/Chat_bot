FROM node:20

WORKDIR /app

COPY package.json ./
COPY yarn.lock ./

RUN yarn install

ENV NODE_ENV=development

COPY . .

EXPOSE 3000

CMD ["yarn", "dev"]