# Step 1: build the app. The files are the same for amd64 and arm64, so they are built only once.
FROM --platform=$BUILDPLATFORM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Step 2: serve the files with Nginx. This image does not run as root, so it uses the port 8080 and not 80.
FROM nginxinc/nginx-unprivileged:1.30-alpine
# Nginx writes the value of BACKEND_URL in this file when the container starts.
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
# Finds the DNS server of the container, for the "resolver" line of the file.
ENV NGINX_ENTRYPOINT_LOCAL_RESOLVERS=1
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
