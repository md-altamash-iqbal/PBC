package com.perfectbuilding.backend.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI pbcOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Perfect Building Construction API")
                        .description("Spring Boot + PostgreSQL REST API with AI Construction Advisor & Cost Estimator.")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Perfect Building Construction")
                                .email("perfectbuildingconstruction86@gmail.com")));
    }
}
