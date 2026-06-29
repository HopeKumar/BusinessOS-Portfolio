package com.businessos.portfolio.service;

import com.businessos.portfolio.model.Skill;
import com.businessos.portfolio.repository.SkillRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SkillService {

    private final SkillRepository skillRepository;

    public SkillService(SkillRepository skillRepository) {
        this.skillRepository = skillRepository;
    }

    public List<Skill> getAllSkills() {
        return skillRepository.findAllByOrderByOrderAsc();
    }

    public Skill createSkill(Skill skill) {
        return skillRepository.save(skill);
    }

    public Optional<Skill> updateSkill(String id, Skill updatedSkill) {
        return skillRepository.findById(id).map(existingSkill -> {
            existingSkill.setCategory(updatedSkill.getCategory());
            existingSkill.setIcon(updatedSkill.getIcon());
            existingSkill.setDescription(updatedSkill.getDescription());
            existingSkill.setSkills(updatedSkill.getSkills());
            existingSkill.setColor(updatedSkill.getColor());
            existingSkill.setOrder(updatedSkill.getOrder());
            return skillRepository.save(existingSkill);
        });
    }

    public boolean deleteSkill(String id) {
        if (skillRepository.existsById(id)) {
            skillRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
