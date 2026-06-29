package com.businessos.portfolio.controller;

import com.businessos.portfolio.service.AnalyticsService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @PostMapping("/track")
    public ResponseEntity<Void> track(
            @RequestBody Map<String, String> payload,
            HttpServletRequest request) {
        
        String eventType = payload.getOrDefault("eventType", "PageView");
        String target = payload.getOrDefault("target", "");
        String country = payload.get("country");
        String ip = request.getRemoteAddr();

        analyticsService.trackEvent(eventType, target, country, ip);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> getAnalyticsSummary() {
        return ResponseEntity.ok(analyticsService.getAggregatedAnalytics());
    }
}
