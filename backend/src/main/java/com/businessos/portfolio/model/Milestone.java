package com.businessos.portfolio.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document(collection = "timeline")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Milestone {
    @Id
    private String id;
    private String year;
    private String category; // Education, Projects, Certificates, Internships, Achievements
    private String title;
    private String subtitle;
    private String details;
    private String icon; // string identifier for icon
    private List<String> images;
    private List<String> links;
    private int order;
}
