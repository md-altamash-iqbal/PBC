package com.perfectbuilding.backend.dto;

import java.util.List;

public record AiEstimateResponse(
        Long logId,
        String projectType,
        int totalBuiltUpAreaSqFt,
        String qualityTier,
        int ratePerSqFtMin,
        int ratePerSqFtMax,
        long estimatedCostMinInr,
        long estimatedCostMaxInr,
        String estimatedDuration,
        List<CostBreakdownItem> breakdown,
        String aiAdvice,
        String provider
) {
    public record CostBreakdownItem(String category, int percentage, long minInr, long maxInr) {}
}
