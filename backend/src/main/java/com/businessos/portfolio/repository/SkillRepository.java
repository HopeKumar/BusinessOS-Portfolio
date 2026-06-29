package com.businessos.portfolio.repository;

import com.businessos.portfolio.model.Skill;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface SkillRepository extends MongoRepository<Skill, String> {
    List<Skill> findAllByOrderByOrderAsc();
}
