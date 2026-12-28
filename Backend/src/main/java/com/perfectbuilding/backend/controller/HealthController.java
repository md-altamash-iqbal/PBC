package com.perfectbuilding.backend.controller;

import com.perfectbuilding.backend.service.AiConstructionService;
import org.springframework.core.env.Environment;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/health")
public class HealthController {

    private final Environment environment;
    private final AiConstructionService aiService;

    public HealthController(Environment environment, AiConstructionService aiService) {
        this.environment = environment;
        this.aiService = aiService;
    }

    @GetMapping
    public Map<String, Object> health() {
        Map<String, Object> status = new LinkedHashMap<>();
        status.put("status", "UP");
        status.put("service", "Perfect Building Construction API");
        status.put("profiles", environment.getActiveProfiles());
        status.put("aiProvider", aiService.getActiveProvider());
        status.put("aiModel", aiService.getActiveModel());
        status.put("swaggerUi", "/swagger-ui.html");
        status.put("timestamp", Instant.now());
        return status;
    }
}
