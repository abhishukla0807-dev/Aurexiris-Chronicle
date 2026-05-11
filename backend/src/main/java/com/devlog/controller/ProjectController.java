package com.devlog.controller;

import com.devlog.dto.ProjectRequest;
import com.devlog.model.Project;
import com.devlog.service.AuthService;
import com.devlog.service.ProjectService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final ProjectService projectService;
    private final AuthService authService;

    public ProjectController(ProjectService projectService, AuthService authService) {
        this.projectService = projectService;
        this.authService = authService;
    }

    @GetMapping
    public ResponseEntity<List<Project>> getAllProjects() {
        return ResponseEntity.ok(projectService.getAllProjects());
    }

    @PostMapping
    public ResponseEntity<?> createProject(
            @RequestBody ProjectRequest request,
            HttpServletRequest httpRequest
    ) {
        if (!authService.isAdmin(httpRequest)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "Unauthorized: Only the portfolio owner can perform this action."));
        }

        try {
            Project project = projectService.createProject(request);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("id", project.getId(), "name", project.getName()));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateProject(
            @PathVariable String id,
            @RequestBody ProjectRequest request,
            HttpServletRequest httpRequest
    ) {
        if (!authService.isAdmin(httpRequest)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "Unauthorized: Only the portfolio owner can perform this action."));
        }
        try {
            Project project = projectService.updateProject(id, request);
            return ResponseEntity.ok(Map.of("id", project.getId(), "name", project.getName()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProject(
            @PathVariable String id,
            HttpServletRequest httpRequest
    ) {
        if (!authService.isAdmin(httpRequest)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "Unauthorized: Only the portfolio owner can perform this action."));
        }
        try {
            projectService.deleteProject(id);
            return ResponseEntity.ok(Map.of("success", true));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
