package com.perfectbuilding.backend.dto;

import java.time.Instant;

public record AiChatResponse(
        Long logId,
        String reply,
        String provider,
        String model,
        Instant timestamp
) {}
