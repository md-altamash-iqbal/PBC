package com.perfectbuilding.backend.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    private final JwtEncoder encoder;
    private final BCryptPasswordEncoder passwords = new BCryptPasswordEncoder(12);
    private final String hash;

    public AuthController(JwtEncoder encoder, @Value("${PBC_ADMIN_PASSWORD:}") String password) {
        this.encoder = encoder;
        int length = password.getBytes(java.nio.charset.StandardCharsets.UTF_8).length;
        this.hash = password.strip().length() >= 14 && length <= 72 ? passwords.encode(password) : null;
    }

    public record Login(String username, String password) {}

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Login input) {
        if (hash == null) return ResponseEntity.status(503).body(Map.of("error", "Admin login is disabled"));
        if (!"admin".equals(input.username()) || input.password() == null ||
            input.password().getBytes(java.nio.charset.StandardCharsets.UTF_8).length > 72 ||
            !passwords.matches(input.password(), hash)) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
        }
        Instant now = Instant.now();
        JwtClaimsSet claims = JwtClaimsSet.builder().issuer("pbc-admin").subject("admin")
            .issuedAt(now).expiresAt(now.plusSeconds(1800)).claim("scope","admin").build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        String token = encoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
        return ResponseEntity.ok().cacheControl(CacheControl.noStore())
            .body(Map.of("accessToken",token,"tokenType","Bearer","expiresIn",1800));
    }
}
