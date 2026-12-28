package com.perfectbuilding.backend.controller;

import com.perfectbuilding.backend.entity.Project;
import com.perfectbuilding.backend.repository.ProjectRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/projects")
public class ProjectController {

    private final ProjectRepository projectRepository;

    public ProjectController(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @GetMapping
    public List<Project> listProjects(@RequestParam(required = false) String category) {
        if (category != null && !category.isBlank() && !category.equalsIgnoreCase("All")) {
            return projectRepository.findByCategoryIgnoreCaseOrderByIdAsc(category.trim());
        }
        return projectRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Project> getProject(@PathVariable Long id) {
        return projectRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Project> createProject(@jakarta.validation.Valid @RequestBody Project project) {
        project.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(projectRepository.save(project));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        if (!projectRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        projectRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
    

    @PutMapping("/{id}")
    public ResponseEntity<Project> update(@PathVariable Long id, @jakarta.validation.Valid @RequestBody Project input) {
        var current = projectRepository.findById(id);
        if (current.isEmpty()) return ResponseEntity.notFound().build();
        input.setId(id);
        input.setCreatedAt(current.get().getCreatedAt());
        return ResponseEntity.ok(projectRepository.save(input));
    }
}
