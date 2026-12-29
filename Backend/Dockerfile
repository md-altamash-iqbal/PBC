FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY Backend/pom.xml ./pom.xml
COPY Backend/maven-render-settings.xml ./settings.xml
COPY Backend/src ./src
# Render's shared network can receive HTTP 429 from Maven Central.
# Use the documented Google-hosted Central mirror and build/test once.
RUN mvn -B -ntp -s settings.xml clean package

FROM eclipse-temurin:17-jre-jammy
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
