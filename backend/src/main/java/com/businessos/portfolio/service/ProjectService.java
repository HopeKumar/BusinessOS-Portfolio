package com.businessos.portfolio.service;

import com.businessos.portfolio.model.Project;
import com.businessos.portfolio.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public List<Project> getAllProjects() {
        return projectRepository.findAllByOrderByOrderAsc();
    }

    public Optional<Project> getProjectBySlug(String slug) {
        return projectRepository.findBySlug(slug);
    }

    public Project createProject(Project project) {
        project.setCreatedDate(new Date());
        project.setUpdatedDate(new Date());
        return projectRepository.save(project);
    }

    public Optional<Project> updateProject(String id, Project updatedProject) {
        return projectRepository.findById(id).map(existingProject -> {
            existingProject.setTitle(updatedProject.getTitle());
            existingProject.setSlug(updatedProject.getSlug());
            existingProject.setShortDescription(updatedProject.getShortDescription());
            existingProject.setLongDescription(updatedProject.getLongDescription());
            existingProject.setHeroImage(updatedProject.getHeroImage());
            existingProject.setGallery(updatedProject.getGallery());
            existingProject.setVideos(updatedProject.getVideos());
            existingProject.setTechnologies(updatedProject.getTechnologies());
            existingProject.setGithubUrl(updatedProject.getGithubUrl());
            existingProject.setLiveDemoUrl(updatedProject.getLiveDemoUrl());
            existingProject.setStatus(updatedProject.getStatus());
            existingProject.setCategory(updatedProject.getCategory());
            existingProject.setFeatured(updatedProject.isFeatured());
            existingProject.setOrder(updatedProject.getOrder());
            existingProject.setRole(updatedProject.getRole());
            existingProject.setMetrics(updatedProject.getMetrics());
            existingProject.setRoi(updatedProject.getRoi());
            existingProject.setTimeline(updatedProject.getTimeline());
            existingProject.setSubtitle(updatedProject.getSubtitle());
            existingProject.setUpdatedDate(new Date());
            return projectRepository.save(existingProject);
        });
    }

    public boolean deleteProject(String id) {
        if (projectRepository.existsById(id)) {
            projectRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
