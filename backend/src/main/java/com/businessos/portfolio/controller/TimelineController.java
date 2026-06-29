package com.businessos.portfolio.controller;

import com.businessos.portfolio.model.Milestone;
import com.businessos.portfolio.service.TimelineService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/timeline")
@CrossOrigin(origins = "*", maxAge = 3600)
public class TimelineController {

    private final TimelineService timelineService;

    public TimelineController(TimelineService timelineService) {
        this.timelineService = timelineService;
    }

    @GetMapping
    public ResponseEntity<List<Milestone>> getAllMilestones() {
        return ResponseEntity.ok(timelineService.getAllMilestones());
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<Milestone>> getMilestonesByCategory(@PathVariable String category) {
        return ResponseEntity.ok(timelineService.getMilestonesByCategory(category));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Milestone> createMilestone(@RequestBody Milestone milestone) {
        return ResponseEntity.status(HttpStatus.CREATED).body(timelineService.createMilestone(milestone));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Milestone> updateMilestone(@PathVariable String id, @RequestBody Milestone milestone) {
        return timelineService.updateMilestone(id, milestone)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteMilestone(@PathVariable String id) {
        if (timelineService.deleteMilestone(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
