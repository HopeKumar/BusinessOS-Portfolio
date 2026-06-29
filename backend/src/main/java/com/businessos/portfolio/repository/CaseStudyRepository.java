package com.businessos.portfolio.repository;

import com.businessos.portfolio.model.CaseStudy;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface CaseStudyRepository extends MongoRepository<CaseStudy, String> {
    Optional<CaseStudy> findByProjectId(String projectId);
    Optional<CaseStudy> findByProjectSlug(String slug);
}
