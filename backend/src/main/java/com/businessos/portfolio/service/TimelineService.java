package com.businessos.portfolio.service;

import com.businessos.portfolio.model.Milestone;
import com.businessos.portfolio.repository.MilestoneRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TimelineService {

    private final MilestoneRepository milestoneRepository;

    public TimelineService(MilestoneRepository milestoneRepository) {
        this.milestoneRepository = milestoneRepository;
    }

    public List<Milestone> getAllMilestones() {
        return milestoneRepository.findAllByOrderByOrderAsc();
    }

    public List<Milestone> getMilestonesByCategory(String category) {
        return milestoneRepository.findAllByCategoryOrderByOrderAsc(category);
    }

    public Milestone createMilestone(Milestone milestone) {
        return milestoneRepository.save(milestone);
    }

    public Optional<Milestone> updateMilestone(String id, Milestone updatedMilestone) {
        return milestoneRepository.findById(id).map(existingMilestone -> {
            existingMilestone.setYear(updatedMilestone.getYear());
            existingMilestone.setCategory(updatedMilestone.getCategory());
            existingMilestone.setTitle(updatedMilestone.getTitle());
            existingMilestone.setSubtitle(updatedMilestone.getSubtitle());
            existingMilestone.setDetails(updatedMilestone.getDetails());
            existingMilestone.setIcon(updatedMilestone.getIcon());
            existingMilestone.setImages(updatedMilestone.getImages());
            existingMilestone.setLinks(updatedMilestone.getLinks());
            existingMilestone.setOrder(updatedMilestone.getOrder());
            return milestoneRepository.save(existingMilestone);
        });
    }

    public boolean deleteMilestone(String id) {
        if (milestoneRepository.existsById(id)) {
            milestoneRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
