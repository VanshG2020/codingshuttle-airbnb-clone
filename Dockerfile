FROM node:22-bookworm-slim AS frontend-build
WORKDIR /app
COPY frontend/package*.json ./
RUN if [ -f package-lock.json ]; then npm ci --legacy-peer-deps --no-audit --no-fund; else npm install --legacy-peer-deps --no-audit --no-fund; fi
COPY frontend/ ./
ENV VITE_SERVER_BASE_URL=/api/v1
RUN npm run build

FROM maven:3.9-eclipse-temurin-21 AS backend-build
WORKDIR /app
COPY backend/pom.xml ./
COPY backend/src ./src
RUN mvn -B -DskipTests package

FROM eclipse-temurin:21-jre-jammy
RUN apt-get update && apt-get install -y --no-install-recommends nginx gettext-base && rm -rf /var/lib/apt/lists/* /etc/nginx/sites-enabled/default
WORKDIR /app
COPY --from=frontend-build /app/dist /var/www/html
COPY --from=backend-build /app/target/airBnbApp-0.0.1-SNAPSHOT.jar /app/backend.jar
COPY deploy/nginx.conf.template /app/nginx.conf.template
COPY deploy/start.sh /app/start.sh
ENV PORT=8080 BACKEND_PORT=8081 COOKIE_SECURE=true
EXPOSE 8080
ENTRYPOINT ["bash", "/app/start.sh"]
