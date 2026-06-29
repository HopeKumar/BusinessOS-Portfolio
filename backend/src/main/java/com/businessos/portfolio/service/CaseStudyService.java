package com.businessos.portfolio.service;

import com.businessos.portfolio.model.CaseStudy;
import com.businessos.portfolio.repository.CaseStudyRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class CaseStudyService {

    private final CaseStudyRepository caseStudyRepository;

    public CaseStudyService(CaseStudyRepository caseStudyRepository) {
        this.caseStudyRepository = caseStudyRepository;
    }

    public Optional<CaseStudy> getCaseStudyBySlug(String slug) {
        return caseStudyRepository.findByProjectSlug(slug);
    }

    public Optional<CaseStudy> getCaseStudyByProjectId(String projectId) {
        return caseStudyRepository.findByProjectId(projectId);
    }

    public CaseStudy createCaseStudy(CaseStudy caseStudy) {
        return caseStudyRepository.save(caseStudy);
    }

    public Optional<CaseStudy> updateCaseStudy(String id, CaseStudy updatedCaseStudy) {
        return caseStudyRepository.findById(id).map(existingCase -> {
            existingCase.setOverview(updatedCaseStudy.getOverview());
            existingCase.setProblem(updatedCaseStudy.getProblem());
            existingCase.setSolution(updatedCaseStudy.getSolution());
            existingCase.setHowItWorks(updatedCaseStudy.getHowItWorks());
            existingCase.setArchitecture(updatedCaseStudy.getArchitecture());
            existingCase.setScreenshots(updatedCaseStudy.getScreenshots());
            existingCase.setVideos(updatedCaseStudy.getVideos());
            existingCase.setChallenges(updatedCaseStudy.getChallenges());
            existingCase.setResults(updatedCaseStudy.getResults());
            existingCase.setLessonsLearned(updatedCaseStudy.getLessonsLearned());
            existingCase.setFutureImprovements(updatedCaseStudy.getFutureImprovements());
            return caseStudyRepository.save(existingCase);
        });
    }

    public boolean deleteCaseStudy(String id) {
        if (caseStudyRepository.existsById(id)) {
            caseStudyRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
