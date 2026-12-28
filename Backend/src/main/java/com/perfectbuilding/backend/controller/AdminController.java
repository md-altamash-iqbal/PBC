package com.perfectbuilding.backend.controller;

import com.perfectbuilding.backend.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {
    private final InquiryRepository inquiries;
    private final QuoteRequestRepository quotes;
    private final ProjectRepository projects;
    private final ServiceOfferingRepository services;

    public AdminController(InquiryRepository inquiries, QuoteRequestRepository quotes,
                           ProjectRepository projects, ServiceOfferingRepository services) {
        this.inquiries = inquiries;
        this.quotes = quotes;
        this.projects = projects;
        this.services = services;
    }

    @GetMapping("/dashboard")
    public Map<String,Long> dashboard() {
        return Map.of("inquiries", inquiries.count(), "quotes", quotes.count(),
            "projects", projects.count(), "services", services.count(),
            "newInquiries", inquiries.countByStatus("NEW"), "pendingQuotes", quotes.countByStatus("PENDING_REVIEW"));
    }

    public enum InquiryStatus { NEW, CONTACTED, CLOSED }
    public enum QuoteStatus { PENDING_REVIEW, IN_PROGRESS, QUOTED, ACCEPTED, DECLINED }
    public record InquiryUpdate(@jakarta.validation.constraints.NotNull InquiryStatus status) {}
    public record QuoteUpdate(@jakarta.validation.constraints.NotNull QuoteStatus status) {}

    @Transactional
    @PatchMapping("/inquiries/{id}/status")
    public ResponseEntity<?> changeInquiry(@PathVariable Long id, @jakarta.validation.Valid @RequestBody InquiryUpdate update) {
        var item = inquiries.findById(id);
        if (item.isEmpty()) return ResponseEntity.notFound().build();
        item.get().setStatus(update.status().name());
        return ResponseEntity.ok(item.get());
    }

    @Transactional
    @PatchMapping("/quotes/{id}/status")
    public ResponseEntity<?> changeQuote(@PathVariable Long id, @jakarta.validation.Valid @RequestBody QuoteUpdate update) {
        var item = quotes.findById(id);
        if (item.isEmpty()) return ResponseEntity.notFound().build();
        item.get().setStatus(update.status().name());
        return ResponseEntity.ok(item.get());
    }
}
