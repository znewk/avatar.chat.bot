FROM node:18-alpine as build

WORKDIR /usr/src/app

# Установить прокси для этапа сборки
ENV HTTP_PROXY=http://192.168.39.131:80
ENV HTTPS_PROXY=http://192.168.39.131:80
ENV NO_PROXY=localhost,127.0.0.1
# Отключение использования SocketsHttpHandler (можно оставить, если это необходимо)
ENV DOTNET_SYSTEM_NET_HTTP_USESOCKETSHTTPHANDLER=false

COPY package*.json .
RUN npm install

COPY . .
RUN npm run build

FROM nginx:stable-alpine as production

RUN rm -rf /usr/share/nginx/html/*
# RUN rm /etc/nginx/conf.d/default.conf
# COPY ./nginx/default.conf /etc/nginx/conf.d/default.conf
COPY ./nginx/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /usr/src/app/dist/ /usr/share/nginx/html
EXPOSE 5173
CMD ["nginx","-g","daemon off;"]