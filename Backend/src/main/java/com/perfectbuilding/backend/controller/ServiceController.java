package com.perfectbuilding.backend.controller;

import com.perfectbuilding.backend.entity.ServiceOffering;
import com.perfectbuilding.backend.repository.ServiceOfferingRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/services")
public class ServiceController {

    private final ServiceOfferingRepository serviceRepository;

    public ServiceController(ServiceOfferingRepository serviceRepository) {
        this.serviceRepository = serviceRepository;
    }

    @GetMapping
    public List<ServiceOffering> listServices() {
        return serviceRepository.findAll();
    }

    @GetMapping("/{slug}")
    public ResponseEntity<ServiceOffering> getBySlug(@PathVariable String slug) {
        return serviceRepository.findBySlug(slug)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<ServiceOffering> create(@jakarta.validation.Valid @RequestBody ServiceOffering service) {
        service.setId(null);
        return ResponseEntity.status(201).body(serviceRepository.save(service));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!serviceRepository.existsById(id)) return ResponseEntity.notFound().build();
        serviceRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<ServiceOffering> update(@PathVariable Long id, @jakarta.validation.Valid @RequestBody ServiceOffering input) {
        var current = serviceRepository.findById(id);
        if (current.isEmpty()) return ResponseEntity.notFound().build();
        input.setId(id);
        
        return ResponseEntity.ok(serviceRepository.save(input));
    }
}
