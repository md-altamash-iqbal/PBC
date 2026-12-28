package com.perfectbuilding.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AiChatRequest(
        @NotBlank(message = "Message is required")
        @Size(max = 2000, message = "Message must be under 2000 characters")
        String message
) {}
