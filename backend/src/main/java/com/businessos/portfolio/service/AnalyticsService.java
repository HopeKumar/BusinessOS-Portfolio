package com.businessos.portfolio.service;

import com.businessos.portfolio.model.AnalyticsRecord;
import com.businessos.portfolio.repository.AnalyticsRepository;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AnalyticsService {

    private final AnalyticsRepository analyticsRepository;

    public AnalyticsService(AnalyticsRepository analyticsRepository) {
        this.analyticsRepository = analyticsRepository;
    }

    public void trackEvent(String eventType, String target, String country, String ip) {
        // Basic IP masking for privacy
        String ipHash = ip != null ? String.valueOf(ip.hashCode()) : "unknown";
        
        AnalyticsRecord record = AnalyticsRecord.builder()
                .eventType(eventType)
                .eventTarget(target)
                .country(country != null ? country : "Unknown")
                .ipHash(ipHash)
                .timestamp(new Date())
                .build();
        
        analyticsRepository.save(record);
    }

    public Map<String, Object> getAggregatedAnalytics() {
        Map<String, Object> stats = new HashMap<>();
        
        stats.put("totalVisitors", analyticsRepository.countByEventType("Visitor"));
        stats.put("totalPageViews", analyticsRepository.countByEventType("PageView"));
        stats.put("totalProjectViews", analyticsRepository.countByEventType("ProjectView"));
        stats.put("totalCaseStudyViews", analyticsRepository.countByEventType("CaseStudyView"));
        stats.put("totalResumeDownloads", analyticsRepository.countByEventType("ResumeDownload"));
        stats.put("totalContactSubmissions", analyticsRepository.countByEventType("ContactFormSubmit"));
        
        List<AnalyticsRecord> recent = analyticsRepository.findTop50ByOrderByTimestampDesc();
        stats.put("recentActivities", recent);

        return stats;
    }
}
