package com.businessos.portfolio.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document(collection = "casestudies")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CaseStudy {
    @Id
    private String id;
    private String projectId;
    private String projectSlug;
    private String overview;
    private String problem;
    private String solution;
    private String howItWorks;
    private String architecture;
    private List<String> screenshots;
    private List<String> videos;
    private String challenges;
    private String results;
    private String lessonsLearned;
    private String futureImprovements;
}
