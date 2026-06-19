# ---- Stage 1: Build the React production bundle --------------------------
FROM node:18-alpine AS build

WORKDIR /app

# Install dependencies first (better layer caching).
COPY package*.json ./
RUN npm install

# Copy source and build.
COPY . .
RUN npm run build

# ---- Stage 2: Serve the static build with nginx -------------------------
FROM nginx:alpine

# Custom nginx config (serves SPA + proxies /api to the backend).
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the production build from the build stage.
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
