package com.businessos.portfolio.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;
import java.util.List;

@Document(collection = "projects")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Project {
    @Id
    private String id;
    private String title;
    private String slug;
    private String shortDescription;
    private String longDescription;
    private String heroImage;
    private List<String> gallery;
    private List<String> videos;
    private List<String> technologies;
    private String githubUrl;
    private String liveDemoUrl;
    private String status;
    private String category;
    private boolean featured;
    private int order;
    private String role;
    private String metrics;
    private String roi;
    private String timeline;
    private String subtitle;
    private Date createdDate;
    private Date updatedDate;
}
