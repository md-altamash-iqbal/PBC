package com.perfectbuilding.backend.repository;

import com.perfectbuilding.backend.entity.QuoteRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuoteRequestRepository extends JpaRepository<QuoteRequest, Long> {
    long countByStatus(String status);
    List<QuoteRequest> findAllByOrderByCreatedAtDesc();
}
