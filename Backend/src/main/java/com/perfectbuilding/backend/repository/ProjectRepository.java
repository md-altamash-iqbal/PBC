package com.perfectbuilding.backend.repository;

import com.perfectbuilding.backend.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByCategoryIgnoreCaseOrderByIdAsc(String category);
}
