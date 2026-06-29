package com.businessos.portfolio.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;

@Document(collection = "analytics")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsRecord {
    @Id
    private String id;
    private String eventType; // Visitor, PageView, ProjectView, CaseStudyView, ResumeDownload, ContactFormSubmit
    private String eventTarget; // e.g. path "/work/businessos-core", or "Resume"
    private String country;
    private String ipHash;
    private Date timestamp;
}
