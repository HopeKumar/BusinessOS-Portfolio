package com.businessos.portfolio.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document(collection = "skills")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Skill {
    @Id
    private String id;
    private String category; // Frontend, Backend, AI, Automation, Cloud, Design
    private String icon;
    private String description;
    private List<String> skills;
    private String color; // copper or blue
    private int order;
}
