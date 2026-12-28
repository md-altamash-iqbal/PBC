package com.perfectbuilding.backend.controller;

import com.perfectbuilding.backend.entity.Inquiry;
import com.perfectbuilding.backend.repository.InquiryRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/inquiries")
public class InquiryController {

    private final InquiryRepository inquiryRepository;

    private final com.perfectbuilding.backend.service.LeadNotifications notifications;

    public InquiryController(InquiryRepository inquiryRepository,
                             com.perfectbuilding.backend.service.LeadNotifications notifications) {
        this.notifications = notifications;
        this.inquiryRepository = inquiryRepository;
    }

    @PostMapping
    public ResponseEntity<Inquiry> submitInquiry(@Valid @RequestBody Inquiry inquiry) {
        inquiry.setId(null);
        inquiry.setStatus("NEW");
        inquiry.setCreatedAt(java.time.Instant.now());
        Inquiry saved = inquiryRepository.save(inquiry);
        notifications.notifyAdmin("inquiry", saved.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping
    public List<Inquiry> listInquiries() {
        return inquiryRepository.findAllByOrderByCreatedAtDesc();
    }
}
