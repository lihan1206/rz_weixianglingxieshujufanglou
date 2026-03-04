FROM node:20-alpine

WORKDIR /app

# 设置 npm 淘宝镜像源
RUN npm config set registry https://registry.npmmirror.com

COPY package*.json ./

# 由于本地可能没有 package-lock.json 初始化时，所以用 npm install - 如果本地有会用 npm ci (按照规范要求应尽量用 npm ci，如果本地先跑了 npm install)
RUN npm install

COPY . .

EXPOSE 8000

CMD ["npm", "start"]
