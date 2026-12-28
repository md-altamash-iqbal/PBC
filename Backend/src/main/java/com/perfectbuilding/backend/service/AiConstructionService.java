package com.perfectbuilding.backend.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.perfectbuilding.backend.dto.AiChatResponse;
import com.perfectbuilding.backend.dto.AiEstimateRequest;
import com.perfectbuilding.backend.dto.AiEstimateResponse;
import com.perfectbuilding.backend.dto.AiEstimateResponse.CostBreakdownItem;
import com.perfectbuilding.backend.entity.AiConversationLog;
import com.perfectbuilding.backend.repository.AiConversationLogRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.text.NumberFormat;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
public class AiConstructionService {

    private static final Logger log = LoggerFactory.getLogger(AiConstructionService.class);

    private static final String SYSTEM_PROMPT = """
            You are the AI Construction Advisor for Perfect Building Construction (PBC),
            based in Danapur, Patna, Bihar, India (Phone: +91 92294 51145, Email: perfectbuildingconstruction86@gmail.com).
            Services offered: Architectural Consultancy, Structural Design, Construction Services,
            Interior Design, Site Supervision, Building Planning, Cost Estimation, and Renovation & Remodeling.
            Hours: Mon-Sat, 9:00 AM - 6:00 PM.
            Give clear, concise, practical advice in plain English (using INR / ₹ for Indian construction costs).
            Remind users that exact BOQs and structural plans are finalized after a site visit and engineer review.
            """;

    private final AiConversationLogRepository logRepository;
    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;

    @Value("${app.ai.gemini.api-key:}")
    private String geminiApiKey;

    @Value("${app.ai.gemini.model:gemini-2.0-flash}")
    private String geminiModel;

    @Value("${app.ai.openai.api-key:}")
    private String openaiApiKey;

    @Value("${app.ai.openai.model:gpt-4o-mini}")
    private String openaiModel;

    public AiConstructionService(AiConversationLogRepository logRepository, ObjectMapper objectMapper) {
        this.logRepository = logRepository;
        this.objectMapper = objectMapper;
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(10))
                .build();
    }

    public String getActiveProvider() {
        if (geminiApiKey != null && !geminiApiKey.isBlank()) return "GEMINI";
        if (openaiApiKey != null && !openaiApiKey.isBlank()) return "OPENAI";
        return "LOCAL_ADVISOR";
    }

    public String getActiveModel() {
        return switch (getActiveProvider()) {
            case "GEMINI" -> geminiModel;
            case "OPENAI" -> openaiModel;
            default -> "pbc-rule-engine-v1";
        };
    }

    public AiChatResponse chat(String userMessage) {
        String provider = getActiveProvider();
        String model = getActiveModel();
        String reply;

        try {
            if ("GEMINI".equals(provider)) {
                reply = callGemini(userMessage);
            } else if ("OPENAI".equals(provider)) {
                reply = callOpenAi(userMessage);
            } else {
                reply = buildLocalAdvice(userMessage);
            }
        } catch (Exception ex) {
            log.warn("External AI provider {} failed, falling back to local advisor: {}", provider, ex.getMessage());
            provider = "LOCAL_ADVISOR";
            model = "pbc-rule-engine-v1";
            reply = buildLocalAdvice(userMessage);
        }

        AiConversationLog saved = saveLog("CHAT", userMessage, reply, provider);
        return new AiChatResponse(saved.getId(), reply, provider, model, saved.getCreatedAt());
    }

    public AiEstimateResponse estimate(AiEstimateRequest request) {
        String tier = request.qualityTier() == null || request.qualityTier().isBlank()
                ? "STANDARD"
                : request.qualityTier().trim().toUpperCase(Locale.ROOT);

        int floors = Math.max(1, request.floors());
        int totalArea = request.areaSqFt() * floors;
        String type = request.projectType().trim();
        boolean isCommercial = type.toLowerCase(Locale.ROOT).contains("commercial");
        boolean isInterior = type.toLowerCase(Locale.ROOT).contains("interior");
        boolean isRenovation = type.toLowerCase(Locale.ROOT).contains("renovation");

        int baseMin;
        int baseMax;

        if (isInterior) {
            baseMin = switch (tier) {
                case "LUXURY" -> 1800;
                case "PREMIUM" -> 1250;
                default -> 850;
            };
            baseMax = baseMin + 450;
        } else if (isRenovation) {
            baseMin = switch (tier) {
                case "LUXURY" -> 1500;
                case "PREMIUM" -> 1050;
                default -> 650;
            };
            baseMax = baseMin + 350;
        } else if (isCommercial) {
            baseMin = switch (tier) {
                case "LUXURY" -> 2600;
                case "PREMIUM" -> 2000;
                default -> 1650;
            };
            baseMax = baseMin + 450;
        } else {
            baseMin = switch (tier) {
                case "LUXURY" -> 2400;
                case "PREMIUM" -> 1850;
                default -> 1450;
            };
            baseMax = baseMin + 350;
        }

        long costMin = (long) totalArea * baseMin;
        long costMax = (long) totalArea * baseMax;

        String duration = estimateDuration(totalArea, floors, isInterior, isRenovation);

        List<CostBreakdownItem> breakdown = isInterior
                ? List.of(
                item("Design & 3D Visualization", 10, costMin, costMax),
                item("Carpentry & Modular Units", 35, costMin, costMax),
                item("False Ceiling & Lighting", 20, costMin, costMax),
                item("Flooring, Painting & Finishes", 25, costMin, costMax),
                item("Supervision & Contingency", 10, costMin, costMax)
        )
                : List.of(
                item("Foundation & RCC Structure", 30, costMin, costMax),
                item("Brickwork, Plaster & Masonry", 18, costMin, costMax),
                item("Flooring, Doors & Windows", 20, costMin, costMax),
                item("Electrical, Plumbing & Waterproofing", 15, costMin, costMax),
                item("Painting & Exterior Elevation", 10, costMin, costMax),
                item("Design, Consultancy & Contingency", 7, costMin, costMax)
        );

        String location = request.location() == null || request.location().isBlank()
                ? "Patna / Bihar"
                : request.location().trim();

        String promptSummary = String.format(
                "Estimate %s, %d sq.ft x %d floor(s) = %d sq.ft, %s tier in %s. Notes: %s",
                type, request.areaSqFt(), floors, totalArea, tier, location,
                request.notes() == null ? "None" : request.notes()
        );

        String provider = getActiveProvider();
        String advice;
        if (!"LOCAL_ADVISOR".equals(provider)) {
            try {
                String aiPrompt = promptSummary +
                        "\nCalculated estimate range: " + formatInr(costMin) + " to " + formatInr(costMax) +
                        " (" + duration + "). Give 3 short, practical tips tailored to this build in 3-4 sentences.";
                advice = "GEMINI".equals(provider) ? callGemini(aiPrompt) : callOpenAi(aiPrompt);
            } catch (Exception ex) {
                log.warn("AI advice call failed during estimate: {}", ex.getMessage());
                provider = "LOCAL_ADVISOR";
                advice = defaultEstimateAdvice(type, tier, location, totalArea);
            }
        } else {
            advice = defaultEstimateAdvice(type, tier, location, totalArea);
        }

        AiConversationLog saved = saveLog("ESTIMATE", promptSummary, advice, provider);

        return new AiEstimateResponse(
                saved.getId(),
                type,
                totalArea,
                tier,
                baseMin,
                baseMax,
                costMin,
                costMax,
                duration,
                breakdown,
                advice,
                provider
        );
    }

    public List<AiConversationLog> getRecentHistory() {
        return logRepository.findTop20ByOrderByCreatedAtDesc();
    }

    private String callGemini(String userMessage) throws Exception {
        String url = "https://generativelanguage.googleapis.com/v1beta/models/"
                + geminiModel + ":generateContent?key=" + geminiApiKey;

        Map<String, Object> body = Map.of(
                "system_instruction", Map.of("parts", List.of(Map.of("text", SYSTEM_PROMPT))),
                "contents", List.of(Map.of("parts", List.of(Map.of("text", userMessage)))),
                "generationConfig", Map.of("temperature", 0.5, "maxOutputTokens", 450)
        );

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .header("Content-Type", "application/json")
                .timeout(Duration.ofSeconds(25))
                .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(body)))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() >= 400) {
            throw new IllegalStateException("Gemini API returned HTTP " + response.statusCode());
        }

        JsonNode root = objectMapper.readTree(response.body());
        JsonNode text = root.path("candidates").path(0).path("content").path("parts").path(0).path("text");
        if (text.isMissingNode() || text.asText().isBlank()) {
            throw new IllegalStateException("Empty Gemini response");
        }
        return text.asText().trim();
    }

    private String callOpenAi(String userMessage) throws Exception {
        Map<String, Object> body = Map.of(
                "model", openaiModel,
                "messages", List.of(
                        Map.of("role", "system", "content", SYSTEM_PROMPT),
                        Map.of("role", "user", "content", userMessage)
                ),
                "temperature", 0.5,
                "max_tokens", 450
        );

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("https://api.openai.com/v1/chat/completions"))
                .header("Content-Type", "application/json")
                .header("Authorization", "Bearer " + openaiApiKey)
                .timeout(Duration.ofSeconds(25))
                .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(body)))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() >= 400) {
            throw new IllegalStateException("OpenAI API returned HTTP " + response.statusCode());
        }

        JsonNode root = objectMapper.readTree(response.body());
        JsonNode text = root.path("choices").path(0).path("message").path("content");
        if (text.isMissingNode() || text.asText().isBlank()) {
            throw new IllegalStateException("Empty OpenAI response");
        }
        return text.asText().trim();
    }

    private String buildLocalAdvice(String input) {
        String q = input.toLowerCase(Locale.ROOT);

        if (q.contains("cost") || q.contains("price") || q.contains("rate") || q.contains("budget") || q.contains("estimate")) {
            return "Typical turnkey construction rates in Patna/Danapur range around ₹1,450–₹1,800/sq.ft (Standard), ₹1,850–₹2,200/sq.ft (Premium), and ₹2,400–₹2,750/sq.ft (Luxury). For an instant itemized breakdown, switch to the Cost Estimator tab! Exact BOQs are finalized after a site visit by Perfect Building Construction.";
        }
        if (q.contains("time") || q.contains("duration") || q.contains("long") || q.contains("month")) {
            return "A residential home or duplex typically takes 8–14 months depending on built-up area, number of floors, approvals, and interior finishes. Commercial projects generally take 12–18 months. We provide a milestone schedule before work begins.";
        }
        if (q.contains("service") || q.contains("offer") || q.contains("interior") || q.contains("design") || q.contains("map") || q.contains("3d")) {
            return "Perfect Building Construction offers Architectural Consultancy (2D floor plans & 3D elevations), Structural Design, Turnkey Construction, Interior Design, Site Supervision, Building Planning, Cost Estimation (BOQ), and Renovation & Remodeling.";
        }
        if (q.contains("contact") || q.contains("phone") || q.contains("address") || q.contains("office") || q.contains("hour") || q.contains("where")) {
            return "You can reach Perfect Building Construction at +91 92294 51145 or perfectbuildingconstruction86@gmail.com. Office: Shop No. 212, Laxmi Narayan Market, Near Ram Janki Chowk, Badi Khagaul, Danapur, Patna, Bihar 801105. Hours: Mon–Sat, 9:00 AM – 6:00 PM.";
        }
        if (q.contains("approval") || q.contains("permit") || q.contains("municip") || q.contains("map")) {
            return "We prepare compliant submission drawings and guide you through municipal approvals in Patna, Danapur, and surrounding areas. Bringing your plot dimensions and land deed copy helps speed up the consultation.";
        }
        if (q.contains("material") || q.contains("quality") || q.contains("steel") || q.contains("cement") || q.contains("supervision")) {
            return "Quality starts with certified TMT steel, graded cement, proper water-cement ratio, curing schedules, and regular on-site civil engineer inspections. Our Site Supervision service checks reinforcement, shuttering, and finishing at every milestone.";
        }
        if (q.contains("hi") || q.contains("hello") || q.contains("hey")) {
            return "Hello! I'm the Perfect Building Construction AI Advisor. Ask me about construction costs in Patna/Bihar, timelines, 2D/3D planning, materials, approvals, or try the Cost Estimator tab for an instant itemized budget.";
        }

        return "Thanks for your question about \"" + input + "\". Our team at Perfect Building Construction can help with planning, structural engineering, turnkey construction, and interiors. Ask about costs, timelines, approvals, or use the Estimator tab — or call us at +91 92294 51145 for a free site consultation.";
    }

    private String defaultEstimateAdvice(String type, String tier, String location, int totalArea) {
        return String.format(
                "For a %s %s project of %d sq.ft in %s, plan a 7–10%% contingency reserve for material price shifts and site soil conditions. " +
                        "Start with soil testing and approved 2D/3D structural drawings to avoid mid-project rework. " +
                        "Book a free consultation with Perfect Building Construction (+91 92294 51145) for a precise BOQ.",
                tier.toLowerCase(Locale.ROOT), type.toLowerCase(Locale.ROOT), totalArea, location
        );
    }

    private String estimateDuration(int totalArea, int floors, boolean isInterior, boolean isRenovation) {
        if (isInterior) return totalArea <= 2500 ? "6 – 10 weeks" : "10 – 16 weeks";
        if (isRenovation) return totalArea <= 2500 ? "2 – 4 months" : "4 – 7 months";
        if (totalArea <= 2500 && floors <= 2) return "8 – 11 months";
        if (totalArea <= 6000) return "11 – 15 months";
        return "15 – 22 months";
    }

    private CostBreakdownItem item(String category, int pct, long minTotal, long maxTotal) {
        return new CostBreakdownItem(category, pct, Math.round(minTotal * (pct / 100.0)), Math.round(maxTotal * (pct / 100.0)));
    }

    private String formatInr(long amount) {
        return "₹" + NumberFormat.getNumberInstance(new Locale("en", "IN")).format(amount);
    }

    private AiConversationLog saveLog(String mode, String prompt, String response, String provider) {
        AiConversationLog entity = new AiConversationLog();
        entity.setMode(mode);
        entity.setPrompt(prompt.length() > 3000 ? prompt.substring(0, 3000) : prompt);
        entity.setResponse(response.length() > 6000 ? response.substring(0, 6000) : response);
        entity.setProvider(provider);
        entity.setCreatedAt(Instant.now());
        return logRepository.save(entity);
    }
}
