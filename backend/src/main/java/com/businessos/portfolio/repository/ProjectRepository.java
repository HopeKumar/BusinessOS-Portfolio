package com.businessos.portfolio.repository;

import com.businessos.portfolio.model.Project;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends MongoRepository<Project, String> {
    Optional<Project> findBySlug(String slug);
    List<Project> findAllByOrderByOrderAsc();
}
