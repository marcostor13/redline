FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY admin/package.json admin/
RUN npm ci
COPY . .
ARG PUBLIC_ADMIN_URL
ENV PUBLIC_ADMIN_URL=$PUBLIC_ADMIN_URL
RUN npm run build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
