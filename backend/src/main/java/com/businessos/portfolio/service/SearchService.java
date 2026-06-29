package com.businessos.portfolio.service;

import com.businessos.portfolio.model.CaseStudy;
import com.businessos.portfolio.model.Milestone;
import com.businessos.portfolio.model.Project;
import com.businessos.portfolio.model.Skill;
import com.businessos.portfolio.repository.CaseStudyRepository;
import com.businessos.portfolio.repository.MilestoneRepository;
import com.businessos.portfolio.repository.ProjectRepository;
import com.businessos.portfolio.repository.SkillRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class SearchService {

    private final ProjectRepository projectRepository;
    private final CaseStudyRepository caseStudyRepository;
    private final SkillRepository skillRepository;
    private final MilestoneRepository milestoneRepository;

    public SearchService(
            ProjectRepository projectRepository,
            CaseStudyRepository caseStudyRepository,
            SkillRepository skillRepository,
            MilestoneRepository milestoneRepository) {
        this.projectRepository = projectRepository;
        this.caseStudyRepository = caseStudyRepository;
        this.skillRepository = skillRepository;
        this.milestoneRepository = milestoneRepository;
    }

    public List<Map<String, Object>> search(String query) {
        List<Map<String, Object>> results = new ArrayList<>();
        if (query == null || query.trim().isEmpty()) {
            return results;
        }
        
        String term = query.toLowerCase().trim();

        // 1. Search Projects
        for (Project project : projectRepository.findAll()) {
            int score = 0;
            if (project.getTitle().toLowerCase().contains(term)) score += 10;
            if (project.getShortDescription().toLowerCase().contains(term)) score += 5;
            if (project.getTechnologies().stream().anyMatch(t -> t.toLowerCase().contains(term))) score += 7;

            if (score > 0) {
                Map<String, Object> match = new HashMap<>();
                match.put("type", "Project");
                match.put("title", project.getTitle());
                match.put("slug", project.getSlug());
                match.put("description", project.getShortDescription());
                match.put("score", score);
                results.add(match);
            }
        }

        // 2. Search Skills
        for (Skill skill : skillRepository.findAll()) {
            int score = 0;
            if (skill.getCategory().toLowerCase().contains(term)) score += 8;
            if (skill.getSkills().stream().anyMatch(s -> s.toLowerCase().contains(term))) score += 6;

            if (score > 0) {
                Map<String, Object> match = new HashMap<>();
                match.put("type", "Skill");
                match.put("title", skill.getCategory());
                match.put("description", String.join(", ", skill.getSkills()));
                match.put("score", score);
                results.add(match);
            }
        }

        // 3. Search Timeline Milestones
        for (Milestone m : milestoneRepository.findAll()) {
            int score = 0;
            if (m.getTitle().toLowerCase().contains(term)) score += 9;
            if (m.getDetails().toLowerCase().contains(term)) score += 4;
            if (m.getCategory().toLowerCase().contains(term)) score += 5;

            if (score > 0) {
                Map<String, Object> match = new HashMap<>();
                match.put("type", "Milestone");
                match.put("title", m.getTitle());
                match.put("description", m.getDetails());
                match.put("score", score);
                results.add(match);
            }
        }

        // Sort by ranked score descending
        results.sort((a, b) -> Integer.compare((int) b.get("score"), (int) a.get("score")));
        return results;
    }
}
