package com.devlog.service;

import com.devlog.dto.ProjectRequest;
import com.devlog.model.Project;
import com.devlog.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public List<Project> getAllProjects() {
        return projectRepository.findAllByOrderByStartDateDesc();
    }

    public Project createProject(ProjectRequest request) {
        Project project = new Project();
        project.setId(generateId());
        project.setName(request.getName());
        project.setDescription(request.getDescription());
        project.setTechStack(request.getTechStack());
        project.setTopic(request.getTopic());
        project.setStatus(request.getStatus());
        project.setGithubUrl(request.getGithubUrl());
        project.setLiveUrl(request.getLiveUrl());
        project.setFeatured(request.isFeatured());
        project.setStartDate(request.getStartDate());
        return projectRepository.save(project);
    }

    public Project updateProject(String id, ProjectRequest request) {
        Project project = projectRepository.findById(id).orElseThrow(() -> new RuntimeException("Project not found"));
        project.setName(request.getName());
        project.setDescription(request.getDescription());
        project.setTechStack(request.getTechStack());
        project.setTopic(request.getTopic());
        project.setStatus(request.getStatus());
        project.setGithubUrl(request.getGithubUrl());
        project.setLiveUrl(request.getLiveUrl());
        project.setFeatured(request.isFeatured());
        project.setStartDate(request.getStartDate());
        return projectRepository.save(project);
    }

    public void deleteProject(String id) {
        projectRepository.deleteById(id);
    }

    private String generateId() {
        return UUID.randomUUID().toString().substring(0, 9);
    }
}
