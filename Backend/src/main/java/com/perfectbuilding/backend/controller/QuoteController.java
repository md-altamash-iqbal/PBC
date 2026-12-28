package com.perfectbuilding.backend.controller;

import com.perfectbuilding.backend.entity.QuoteRequest;
import com.perfectbuilding.backend.repository.QuoteRequestRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import jakarta.validation.Valid;
import jakarta.validation.Validator;
import com.perfectbuilding.backend.service.LeadNotifications;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/quotes")
public class QuoteController {

    private final QuoteRequestRepository quoteRepository;

    @Value("${app.upload.dir:./uploads}")
    private String uploadDir;

    private final LeadNotifications notifications;
    private final Validator validator;

    public QuoteController(QuoteRequestRepository quoteRepository, LeadNotifications notifications, Validator validator) {
        this.notifications = notifications;
        this.validator = validator;
        this.quoteRepository = quoteRepository;
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<QuoteRequest> submitQuoteJson(@Valid @RequestBody QuoteRequest quote) {
        quote.setId(null);
        quote.setCreatedAt(java.time.Instant.now());
        quote.setAttachmentPaths(new ArrayList<>());
        quote.setStatus("PENDING_REVIEW");
        return persist(quote);
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<QuoteRequest> submitQuoteMultipart(
            @RequestParam String name,
            @RequestParam String email,
            @RequestParam String phone,
            @RequestParam String projectType,
            @RequestParam String location,
            @RequestParam(required = false) String budget,
            @RequestParam(required = false) String areaSqFt,
            @RequestParam String description,
            @RequestParam(value = "files", required = false) List<MultipartFile> files
    ) throws IOException {
        QuoteRequest quote = new QuoteRequest();
        quote.setName(name);
        quote.setEmail(email);
        quote.setPhone(phone);
        quote.setProjectType(projectType);
        quote.setLocation(location);
        quote.setBudget(budget);
        quote.setAreaSqFt(areaSqFt);
        quote.setDescription(description);
        quote.setStatus("PENDING_REVIEW");

        if (!validator.validate(quote).isEmpty() || (files != null && files.size() > 5)) {
            return ResponseEntity.badRequest().build();
        }
        Path dir = Paths.get(uploadDir).toAbsolutePath().normalize();
        List<Path> written = new ArrayList<>();
        try {
            if (files != null && !files.isEmpty()) {
                Files.createDirectories(dir);
                for (MultipartFile file : files) {
                    String ext = extension(file);
                    Path target = dir.resolve(UUID.randomUUID() + ext);
                    try (var input = file.getInputStream()) {
                        Files.copy(input, target);
                    }
                    written.add(target);
                    quote.getAttachmentPaths().add("/uploads/" + target.getFileName());
                }
            }
            return persist(quote);
        } catch (IOException | RuntimeException failure) {
            for (Path target : written) Files.deleteIfExists(target);
            throw failure;
        }
    }

    private String extension(MultipartFile file) throws IOException {
        String signature;
        try (var input = file.getInputStream()) {
            signature = java.util.HexFormat.of().formatHex(input.readNBytes(8));
        }
        if (signature.startsWith("255044462d")) return ".pdf";
        if (signature.startsWith("ffd8ff")) return ".jpg";
        if (signature.equals("89504e470d0a1a0a")) return ".png";
        throw new IllegalArgumentException("Invalid attachment");
    }

    private ResponseEntity<QuoteRequest> persist(QuoteRequest quote) {
        QuoteRequest saved = quoteRepository.save(quote);
        notifications.notifyAdmin("quote", saved.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping
    public List<QuoteRequest> listQuotes() {
        return quoteRepository.findAllByOrderByCreatedAtDesc();
    }
}
