package com.perfectbuilding.backend.repository;

import com.perfectbuilding.backend.entity.Inquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {
    long countByStatus(String status);
    List<Inquiry> findAllByOrderByCreatedAtDesc();
}
