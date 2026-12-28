package com.perfectbuilding.backend.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record AiEstimateRequest(
        @NotBlank(message = "Project type is required")
        String projectType,
        @Min(value = 200, message = "Area must be at least 200 sq. ft.")
        @Max(value = 200000, message = "Area must be under 200,000 sq. ft.")
        int areaSqFt,
        @Min(value = 1, message = "Floors must be at least 1")
        @Max(value = 30, message = "Floors must be under 30")
        int floors,
        String qualityTier,
        String location,
        String notes
) {}
