package com.businessos.portfolio.controller;

import com.businessos.portfolio.model.CaseStudy;
import com.businessos.portfolio.service.CaseStudyService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/case-studies")
@CrossOrigin(origins = "*", maxAge = 3600)
public class CaseStudyController {

    private final CaseStudyService caseStudyService;

    public CaseStudyController(CaseStudyService caseStudyService) {
        this.caseStudyService = caseStudyService;
    }

    @GetMapping("/{slug}")
    public ResponseEntity<CaseStudy> getCaseStudyBySlug(@PathVariable String slug) {
        return caseStudyService.getCaseStudyBySlug(slug)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CaseStudy> createCaseStudy(@RequestBody CaseStudy caseStudy) {
        return ResponseEntity.status(HttpStatus.CREATED).body(caseStudyService.createCaseStudy(caseStudy));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CaseStudy> updateCaseStudy(@PathVariable String id, @RequestBody CaseStudy caseStudy) {
        return caseStudyService.updateCaseStudy(id, caseStudy)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteCaseStudy(@PathVariable String id) {
        if (caseStudyService.deleteCaseStudy(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
