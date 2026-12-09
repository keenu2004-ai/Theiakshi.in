# Stage 1: Build static pre-rendered output
FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_SITE_URL=https://theiakshi.in
ARG VITE_CONFIGURATOR_URL=https://theiakshi.in/configurator
RUN export VITE_SITE_URL="${VITE_SITE_URL:-https://theiakshi.in}" \
  && export VITE_CONFIGURATOR_URL="${VITE_CONFIGURATOR_URL:-https://theiakshi.in/configurator}" \
  && npm run build

# Stage 2: Serve static build with Nginx
FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
