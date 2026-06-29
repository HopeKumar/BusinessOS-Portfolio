package com.businessos.portfolio.repository;

import com.businessos.portfolio.model.Milestone;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface MilestoneRepository extends MongoRepository<Milestone, String> {
    List<Milestone> findAllByOrderByOrderAsc();
    List<Milestone> findAllByCategoryOrderByOrderAsc(String category);
}
