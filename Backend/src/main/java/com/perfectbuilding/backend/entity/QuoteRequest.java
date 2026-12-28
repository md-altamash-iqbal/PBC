package com.perfectbuilding.backend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "quote_requests")
public class QuoteRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    @NotBlank
    @Size(max = 255)
    private String name;

    @Column(nullable = false)
    @NotBlank
    @Email
    @Size(max = 255)
    private String email;

    @Column(nullable = false)
    @NotBlank
    @Size(max = 255)
    private String phone;

    @Column(nullable = false)
    @NotBlank
    @Size(max = 255)
    private String projectType;

    @Column(nullable = false)
    @NotBlank
    @Size(max = 255)
    private String location;

    @Size(max = 255)
    private String budget;

    @Size(max = 255)
    private String areaSqFt;

    @Column(nullable = false, length = 4000)
    @NotBlank
    @Size(max = 4000)
    private String description;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "quote_attachments", joinColumns = @JoinColumn(name = "quote_id"))
    @Column(name = "file_path")
    private List<String> attachmentPaths = new ArrayList<>();

    @Size(max = 255)
    private String status = "PENDING_REVIEW";

    private Instant createdAt = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getProjectType() { return projectType; }
    public void setProjectType(String projectType) { this.projectType = projectType; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getBudget() { return budget; }
    public void setBudget(String budget) { this.budget = budget; }

    public String getAreaSqFt() { return areaSqFt; }
    public void setAreaSqFt(String areaSqFt) { this.areaSqFt = areaSqFt; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public List<String> getAttachmentPaths() { return attachmentPaths; }
    public void setAttachmentPaths(List<String> attachmentPaths) { this.attachmentPaths = attachmentPaths; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
