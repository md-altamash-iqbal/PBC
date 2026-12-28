package com.perfectbuilding.backend.controller;

import com.perfectbuilding.backend.dto.AiChatRequest;
import com.perfectbuilding.backend.dto.AiChatResponse;
import com.perfectbuilding.backend.dto.AiEstimateRequest;
import com.perfectbuilding.backend.dto.AiEstimateResponse;
import com.perfectbuilding.backend.entity.AiConversationLog;
import com.perfectbuilding.backend.service.AiConstructionService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/ai")
public class AiController {

    private final AiConstructionService aiService;

    public AiController(AiConstructionService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/chat")
    public AiChatResponse chat(@Valid @RequestBody AiChatRequest request) {
        return aiService.chat(request.message());
    }

    @PostMapping("/estimate")
    public AiEstimateResponse estimate(@Valid @RequestBody AiEstimateRequest request) {
        return aiService.estimate(request);
    }

    @GetMapping("/history")
    public List<AiConversationLog> history() {
        return aiService.getRecentHistory();
    }
}
