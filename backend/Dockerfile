# ChronosGrid backend — production image
FROM node:18-alpine

WORKDIR /app

# Create a dedicated non-root user/group for security.
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Install production dependencies first (better layer caching).
COPY package*.json ./
RUN npm install --production && npm cache clean --force

# Copy application source.
COPY . .

# Runtime configuration.
ENV NODE_ENV=production
ENV PORT=5000

# Drop root privileges — own the app files as the non-root user.
RUN chown -R appuser:appgroup /app
USER appuser

EXPOSE 5000

# Simple container health check hitting the API health endpoint.
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:5000/api/health || exit 1

CMD ["node", "server.js"]
