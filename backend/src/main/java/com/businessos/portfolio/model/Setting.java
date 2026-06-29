package com.businessos.portfolio.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Map;

@Document(collection = "settings")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Setting {
    @Id
    private String id;
    private String websiteTitle;
    private String seoDescription;
    private Map<String, String> socialLinks;
    private Map<String, String> contactInfo;
    private String footerText;
    private String resumeUrl;
}
