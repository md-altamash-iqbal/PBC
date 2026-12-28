package com.perfectbuilding.backend.config;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import org.springframework.context.annotation.*;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.web.SecurityFilterChain;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import static org.springframework.http.HttpMethod.*;
import static org.springframework.security.config.Customizer.withDefaults;

@Configuration
public class SecurityConfig {
    // Each process has its own key. Restarting the server expires every login.
    @Bean
    SecretKey signingKey() throws Exception {
        KeyGenerator generator = KeyGenerator.getInstance("HmacSHA256");
        generator.init(256);
        return generator.generateKey();
    }

    @Bean
    JwtEncoder encoder(SecretKey key) {
        return new NimbusJwtEncoder(new ImmutableSecret<>(key));
    }

    @Bean
    JwtDecoder decoder(SecretKey key) {
        NimbusJwtDecoder decoder = NimbusJwtDecoder.withSecretKey(key).build();
        decoder.setJwtValidator(JwtValidators.createDefaultWithIssuer("pbc-admin"));
        return decoder;
    }

    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        // This API only accepts bearer headers. It never authenticates by cookie.
        return http.cors(withDefaults()).csrf(csrf -> csrf.disable())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(r -> r
                .requestMatchers(GET, "/api/v1/health", "/api/v1/projects", "/api/v1/projects/*",
                    "/api/v1/services", "/api/v1/services/*", "/admin.html",
                    "/swagger-ui.html", "/swagger-ui/**", "/v3/api-docs/**").permitAll()
                .requestMatchers(POST, "/api/v1/auth/login", "/api/v1/inquiries",
                    "/api/v1/quotes", "/api/v1/ai/chat", "/api/v1/ai/estimate").permitAll()
                .requestMatchers("/api/**", "/uploads/**").hasAuthority("SCOPE_admin")
                .anyRequest().denyAll())
            .oauth2ResourceServer(o -> o.jwt(withDefaults())).build();
    }
}
