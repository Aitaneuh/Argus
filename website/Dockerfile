# Argus website: a static Vue build served by nginx
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Where Delta runs: the Play links and the live results point there
ARG VITE_DELTA_URL=https://delta.aitaneuh.com
ENV VITE_DELTA_URL=$VITE_DELTA_URL
# Refreshes the release list from GitHub; keeps the saved copy when GitHub is unreachable
RUN npm run build

FROM nginx:1.27-alpine
ARG VITE_DELTA_URL=https://delta.aitaneuh.com
ENV DELTA_URL=$VITE_DELTA_URL
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
