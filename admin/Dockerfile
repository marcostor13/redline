# Build context: repo root
FROM node:22-alpine
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
COPY admin/package.json admin/
RUN npm ci -w admin --include=dev
COPY admin admin
RUN npm -w admin run build
ENV NODE_ENV=production
USER node
EXPOSE 3001
CMD ["npm", "-w", "admin", "run", "start"]
