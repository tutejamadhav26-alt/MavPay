# syntax=docker/dockerfile:1

# ---------- Build stage ----------
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app

# Copy Maven metadata first for caching
COPY pom.xml .
COPY src ./src

# Package the application (skip tests for speed)
RUN mvn clean package -DskipTests

# ---------- Runtime stage ----------
FROM eclipse-temurin:17-jre
WORKDIR /app

# Bring the built jar into the runtime image
COPY --from=build /app/target/*.jar app.jar

# Expose the Spring Boot port
EXPOSE 8082

# Run the Spring Boot application
ENTRYPOINT ["java","-jar","/app/app.jar"]
