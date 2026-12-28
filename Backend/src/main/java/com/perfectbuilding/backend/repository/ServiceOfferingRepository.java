package com.perfectbuilding.backend.repository;

import com.perfectbuilding.backend.entity.ServiceOffering;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ServiceOfferingRepository extends JpaRepository<ServiceOffering, Long> {
    Optional<ServiceOffering> findBySlug(String slug);
}
